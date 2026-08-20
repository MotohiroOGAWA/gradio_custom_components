
import gradio as gr
from app import demo as app
import os

_docs = {'MSEntityViewer': {'description': 'Display an msentity MSDataset as a searchable spectrum table.\n\nEach row contains a spectrum button. Clicking it opens (or reuses) a separate\nbrowser window and switches that window to the selected mass spectrum.', 'members': {'__init__': {'value': {'type': 'typing.Any', 'default': 'None', 'description': None}, 'page_size': {'type': 'int', 'default': '20', 'description': None}, 'initial_page': {'type': 'int', 'default': '1', 'description': None}, 'initial_columns': {'type': 'list[str] | None', 'default': 'None', 'description': None}, 'width': {'type': 'int | str | None', 'default': 'None', 'description': None}, 'height': {'type': 'int | str | None', 'default': 'None', 'description': None}, 'label': {'type': 'str | None', 'default': 'None', 'description': None}, 'scale': {'type': 'int | None', 'default': '1', 'description': None}, 'min_width': {'type': 'int | None', 'default': 'None', 'description': None}, 'kwargs': {'type': 'typing.Any', 'description': None}, 'return': {'type': 'None', 'description': None}}, 'postprocess': {'value': {'type': 'typing.Any', 'description': "The output data received by the component from the user's function in the backend."}}, 'preprocess': {'return': {'type': 'typing.Any', 'description': "The preprocessed input data sent to the user's function in the backend."}, 'value': None}}, 'events': {'change': {'type': None, 'default': None, 'description': ''}, 'select': {'type': None, 'default': None, 'description': ''}, 'page_request': {'type': None, 'default': None, 'description': ''}}}, '__meta__': {'additional_interfaces': {}, 'user_fn_refs': {'MSEntityViewer': []}}}

abs_path = os.path.join(os.path.dirname(__file__), "css.css")

with gr.Blocks(
    css=abs_path,
    theme=gr.themes.Default(
        font_mono=[
            gr.themes.GoogleFont("Inconsolata"),
            "monospace",
        ],
    ),
) as demo:
    gr.Markdown(
"""
# `gradio_msentityviewer`

<div style="display: flex; gap: 7px;">
<img alt="Static Badge" src="https://img.shields.io/badge/version%20-%200.1.0%20-%20orange">  
</div>

A Gradio table viewer for msentity datasets with an interactive spectrum window.
""", elem_classes=["md-custom"], header_links=True)
    app.render()
    gr.Markdown(
"""
## Installation

```bash
pip install gradio_msentityviewer
```

## Usage

```python
import gradio as gr
import numpy as np
import pandas as pd
from msentity import MSDataset, PeakSeries

from gradio_msentityviewer import MSEntityViewer


metadata = pd.DataFrame(
    {
        "Name": ["Caffeine", "Benzoic acid", "Glucose"],
        "PrecursorMZ": [195.0877, 121.0295, 179.0561],
        "IonMode": ["POSITIVE", "NEGATIVE", "NEGATIVE"],
        "AdductType": ["[M+H]+", "[M-H]-", "[M-H]-"],
    }
)
peaks = np.array(
    [
        [55.0, 8], [110.071, 24], [138.066, 100], [195.088, 62],
        [51.0, 12], [77.039, 100], [105.034, 48], [121.03, 72],
        [59.013, 22], [71.013, 48], [89.024, 100], [179.056, 33],
    ],
    dtype=float,
)
dataset = MSDataset(
    metadata,
    PeakSeries(peaks, np.array([0, 4, 8, 12])),
    description="Small msentity example",
    tags=["demo"],
)

with gr.Blocks(title="MSEntityViewer demo") as demo:
    gr.Markdown("# msentity spectrum browser")
    MSEntityViewer(dataset, label="Mass spectra", page_size=20)

if __name__ == "__main__":
    demo.launch()

```
""", elem_classes=["md-custom"], header_links=True)


    gr.Markdown("""
## `MSEntityViewer`

### Initialization
""", elem_classes=["md-custom"], header_links=True)

    gr.ParamViewer(value=_docs["MSEntityViewer"]["members"]["__init__"], linkify=[])


    gr.Markdown("### Events")
    gr.ParamViewer(value=_docs["MSEntityViewer"]["events"], linkify=['Event'])




    gr.Markdown("""

### User function

The impact on the users predict function varies depending on whether the component is used as an input or output for an event (or both).

- When used as an Input, the component only impacts the input signature of the user function.
- When used as an output, the component only impacts the return signature of the user function.

The code snippet below is accurate in cases where the component is used as both an input and an output.

- **As input:** Is passed, the preprocessed input data sent to the user's function in the backend.
- **As output:** Should return, the output data received by the component from the user's function in the backend.

 ```python
def predict(
    value: typing.Any
) -> typing.Any:
    return value
```
""", elem_classes=["md-custom", "MSEntityViewer-user-fn"], header_links=True)




    demo.load(None, js=r"""function() {
    const refs = {};
    const user_fn_refs = {
          MSEntityViewer: [], };
    requestAnimationFrame(() => {

        Object.entries(user_fn_refs).forEach(([key, refs]) => {
            if (refs.length > 0) {
                const el = document.querySelector(`.${key}-user-fn`);
                if (!el) return;
                refs.forEach(ref => {
                    el.innerHTML = el.innerHTML.replace(
                        new RegExp("\\b"+ref+"\\b", "g"),
                        `<a href="#h-${ref.toLowerCase()}">${ref}</a>`
                    );
                })
            }
        })

        Object.entries(refs).forEach(([key, refs]) => {
            if (refs.length > 0) {
                const el = document.querySelector(`.${key}`);
                if (!el) return;
                refs.forEach(ref => {
                    el.innerHTML = el.innerHTML.replace(
                        new RegExp("\\b"+ref+"\\b", "g"),
                        `<a href="#h-${ref.toLowerCase()}">${ref}</a>`
                    );
                })
            }
        })
    })
}

""")

demo.launch()
