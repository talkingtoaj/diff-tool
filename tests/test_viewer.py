"""The embeddable viewer, driven in a real browser."""
from pathlib import Path

import pytest
from playwright.sync_api import expect

from diff_tool import DiffService

DIST = Path(__file__).resolve().parent.parent / "frontend" / "dist"
OLD = ("Mara ran. She fell! Nobody came.\n\n" + "".join(f"Quiet paragraph {i}.\n\n" for i in range(9))
       + '<mark class="editor-note" data-comment="Too &quot;slow&quot;?">The rain kept on.</mark> It was cold.\n\nThe end.\n')
NEW = OLD.replace("She fell!", "She slipped and fell!").replace("It was cold.", "It was bitterly cold.").replace("\n\nThe end.", "\n\nOne more. <b>Bold</b>\n\nThe end.")


@pytest.fixture
def viewer(page):
    page.set_content('<div id="v" style="height:700px"></div>')
    page.add_style_tag(path=str(DIST / "style.css"))
    page.add_script_tag(path=str(DIST / "diff-tool-viewer.umd.cjs"))
    page.evaluate("""blocks => {
        window.state = {}; window.saved = null;
        window.viewer = DiffTool.mount(document.getElementById('v'), {
            blocks, theme: 'dark', getStateRef: state, onSave: r => { saved = r }, onCancel() {},
            marks: { 'editor-note': { label: 'Editor note', color: '#e0b84c' } } });
    }""", DiffService.generate_diff(OLD, NEW))
    return page


text = lambda page: page.evaluate("state.getText()")


def test_nothing_touched_saves_the_new_text(viewer):
    viewer.get_by_role("button", name="Save").click()
    saved = viewer.evaluate("saved")
    assert saved["text"] == NEW
    assert DiffService.reconstruct_from_blocks(saved["blocks"]) == NEW


def test_put_one_back_then_all_then_undo(viewer):
    viewer.locator(".is-toggle").first.click()
    assert text(viewer) == NEW.replace("She slipped and fell!", "She fell!")
    expect(viewer.get_by_text("3 changes, 1 put back")).to_be_visible()
    viewer.get_by_role("button", name="Put everything back").click()
    assert text(viewer) == OLD
    viewer.keyboard.press("Control+z")
    viewer.keyboard.press("Control+z")
    assert text(viewer) == NEW
    viewer.keyboard.press("Control+y")
    assert text(viewer) == NEW.replace("She slipped and fell!", "She fell!")


def test_the_arrow_puts_a_paragraph_back(viewer):
    viewer.get_by_role("button", name="Put the old text back").nth(1).click()
    assert text(viewer) == NEW.replace("bitterly ", "")


def test_marks_show_as_notes_and_html_stays_text(viewer):
    expect(viewer.get_by_text('Editor note: Too "slow"?').first).to_be_visible()
    body = viewer.locator("#v").inner_text()
    assert "<mark" not in body and "data-comment" not in body
    assert "<b>Bold</b>" in body


def test_unchanged_text_is_folded(viewer):
    assert "Quiet paragraph 5." not in viewer.locator("#v").inner_text()
    viewer.get_by_role("button", name="unchanged paragraphs").click()
    assert "Quiet paragraph 5." in viewer.locator("#v").inner_text()


def test_editing_a_paragraph_keeps_the_other_changes_apart(viewer):
    viewer.locator(".diff-tool-viewer__side--new").first.get_by_text("Mara ran.").dblclick()
    viewer.locator("textarea").press("Control+Home")
    viewer.keyboard.type("Then ")
    viewer.get_by_text("Original", exact=True).click()
    assert text(viewer) == "Then " + NEW
    expect(viewer.locator(".is-toggle").first).to_have_text("Then Mara ran. ")
    viewer.locator(".is-toggle").nth(1).click()
    assert text(viewer) == "Then " + NEW.replace("She slipped and fell!", "She fell!")


def edit(viewer, words, change):
    """Double-click these words, change the paragraph, and leave the box."""
    viewer.locator(".diff-tool-viewer__side--new").get_by_text(words).first.dblclick()
    box = viewer.locator("textarea")
    now = box.input_value()
    box.fill(change(now))
    viewer.get_by_text("Original", exact=True).click()
    return now


def test_double_click_on_a_change_edits_it_as_it_is(viewer):
    now = edit(viewer, "slipped", lambda t: t)
    assert "She slipped and fell!" in now
    assert text(viewer) == NEW
    expect(viewer.get_by_role("button", name="Undo")).to_be_disabled()


def test_put_everything_back_takes_typing_back_too(viewer):
    edit(viewer, "The end.", lambda t: t.replace("The end.", "The very end."))
    assert text(viewer) == NEW.replace("The end.", "The very end.")
    viewer.get_by_role("button", name="Put everything back").click()
    assert text(viewer) == OLD


def test_an_edit_over_several_pieces_is_one_change(viewer):
    edit(viewer, "Mara ran.", lambda t: t.replace("Mara ran.", "Mara fled.").replace("Nobody came.", "Nobody came. Ever."))
    assert text(viewer) == NEW.replace("Mara ran.", "Mara fled.").replace("Nobody came.", "Nobody came. Ever.")
    viewer.locator(".is-toggle").first.click()
    assert text(viewer) == NEW.replace("She slipped and fell!", "She fell!")
    viewer.keyboard.press("Control+z")
    viewer.keyboard.press("Control+z")
    assert text(viewer) == NEW


def test_typing_over_a_paragraph_keeps_the_blank_line_after_it(viewer):
    edit(viewer, "Mara ran.", lambda t: "All new.")
    assert text(viewer) == NEW.replace("Mara ran. She slipped and fell! Nobody came.", "All new.")
    edit(viewer, "All new.", lambda t: "")
    assert text(viewer) == NEW.split("\n\n", 1)[1]


def test_windows_line_endings_stay(page):
    old, new = "One.\r\n\r\nTwo. Three.\r\n", "One.\r\n\r\nTwo. Four.\r\n"
    page.set_content('<div id="v"></div>')
    page.add_script_tag(path=str(DIST / "diff-tool-viewer.umd.cjs"))
    page.evaluate("b => { window.state = {}; DiffTool.mount(document.getElementById('v'), { blocks: b, getStateRef: state, onSave() {}, onCancel() {} }) }",
                  DiffService.generate_diff(old, new))
    edit(page, "Two.", lambda t: t.replace("Two.", "Too."))
    assert text(page) == new.replace("Two.", "Too.")


def test_next_goes_round(viewer):
    for _ in range(4):
        viewer.get_by_role("button", name="Next").click()
    expect(viewer.locator(".is-here")).to_have_text("She slipped and fell!")


def test_blocks_without_exact_text_still_open(page):
    page.set_content('<div id="v"></div>')
    page.add_script_tag(path=str(DIST / "diff-tool-viewer.umd.cjs"))
    page.evaluate("""() => { window.state = {}; DiffTool.mount(document.getElementById('v'), { getStateRef: state, onSave() {}, onCancel() {},
        blocks: [{ type: 'changed', original_sentences: ['A.'], modified_sentences: ['B.'], original_start: 0, modified_start: 0 }] }) }""")
    assert page.evaluate("state.getBlocks()[0].modified_sentences") == ["B."]


def test_paragraphs_sit_close_together(viewer):
    """The blank line after a paragraph is kept in the text but takes no room on screen."""
    rows = viewer.locator(".diff-tool-viewer__row").filter(has_text="Quiet paragraph 0.")
    assert rows.first.bounding_box()["height"] < 34
    viewer.locator(".diff-tool-viewer__row").filter(has_text="One more.").get_by_role("button", name="Put the old text back").click()
    assert text(viewer) == NEW.replace("One more. <b>Bold</b>\n\n", "")


@pytest.mark.parametrize("old, new", [("Rose red\nSky blue\n", "Rose red\n\nSky blue\n"), ("One.\n\nTwo.\n", "One.\n\n\n\nTwo.\n")])
def test_a_change_of_only_blank_lines_can_be_seen(viewer, old, new):
    viewer.evaluate("""blocks => { viewer.unmount();
        DiffTool.mount(document.getElementById('v'), { blocks, getStateRef: state, onSave() {}, onCancel() {} }) }""", DiffService.generate_diff(old, new))
    changed = viewer.locator(".diff-tool-viewer__row.is-changed")
    assert changed.first.bounding_box()["height"] > 45
    changed.first.locator(".diff-tool-viewer__arrow").click()
    assert text(viewer) == old
