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
    viewer.locator(".is-toggle").first.click()
    assert text(viewer) == "Then " + NEW.replace("She slipped and fell!", "She fell!")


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
