
import gradio as gr
from app import demo as app
import os

_docs = {'InteractivePlot': {'description': 'A base class for defining methods that all input/output components should have.', 'members': {'__init__': {'value': {'type': 'Any', 'default': 'None', 'description': None}, 'label': {'type': 'str | I18nData | None', 'default': 'None', 'description': None}, 'info': {'type': 'str | I18nData | None', 'default': 'None', 'description': None}, 'show_label': {'type': 'bool | None', 'default': 'None', 'description': None}, 'container': {'type': 'bool', 'default': 'True', 'description': None}, 'scale': {'type': 'int | None', 'default': 'None', 'description': None}, 'min_width': {'type': 'int | None', 'default': 'None', 'description': None}, 'interactive': {'type': 'bool | None', 'default': 'None', 'description': None}, 'visible': {'type': 'bool | Literal["hidden"]', 'default': 'True', 'description': None}, 'elem_id': {'type': 'str | None', 'default': 'None', 'description': None}, 'elem_classes': {'type': 'list[str] | str | None', 'default': 'None', 'description': None}, 'render': {'type': 'bool', 'default': 'True', 'description': None}, 'key': {'type': 'int | str | tuple[int | str, ...] | None', 'default': 'None', 'description': None}, 'preserved_by_key': {'type': 'list[str] | str | None', 'default': '"value"', 'description': None}, 'load_fn': {'type': 'Callable | None', 'default': 'None', 'description': None}, 'every': {'type': 'Timer | float | None', 'default': 'None', 'description': None}, 'inputs': {'type': 'Component | Sequence[Component] | set[Component] | None', 'default': 'None', 'description': None}}, 'postprocess': {'value': {'type': 'typing.Any', 'description': "The output data received by the component from the user's function in the backend."}}, 'preprocess': {'return': {'type': 'typing.Any', 'description': "The preprocessed input data sent to the user's function in the backend."}, 'value': None}}, 'events': {'change': {'type': None, 'default': None, 'description': ''}, 'click': {'type': None, 'default': None, 'description': ''}, 'select': {'type': None, 'default': None, 'description': ''}, 'hover': {'type': None, 'default': None, 'description': ''}, 'relayout': {'type': None, 'default': None, 'description': ''}, 'double_click': {'type': None, 'default': None, 'description': ''}}}, '__meta__': {'additional_interfaces': {}, 'user_fn_refs': {'InteractivePlot': []}}}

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
# `gradio_interactiveplot`

<div style="display: flex; gap: 7px;">
<img alt="Static Badge" src="https://img.shields.io/badge/version%20-%200.0.1%20-%20orange">  
</div>

An interactive Plotly-based component that displays plots and returns clicked point information.
""", elem_classes=["md-custom"], header_links=True)
    app.render()
    gr.Markdown(
"""
## Installation

```bash
pip install gradio_interactiveplot
```

## Usage

```python
import gradio as gr
import plotly.graph_objects as go

from gradio_interactiveplot import InteractivePlot
from gradio_interactiveplot.events import (
    PlotClickData,
    PlotDoubleClickData,
    PlotHoverData,
    PlotRelayoutData,
    PlotSelectData,
)


def make_scatter():
    fig = go.Figure()
    fig.add_trace(go.Scatter(
        x=[100, 150, 200, 250],
        y=[0.2, 0.8, 0.5, 0.9],
        mode="markers+lines",
        name="Peaks",
        customdata=[
            {"peak_id": 0, "label": "peak_100"},
            {"peak_id": 1, "label": "peak_150"},
            {"peak_id": 2, "label": "peak_200"},
            {"peak_id": 3, "label": "peak_250"},
        ],
    ))
    fig.update_layout(title="Scatter / MS Peaks", dragmode="select")
    return fig


def make_bar():
    fig = go.Figure()
    fig.add_trace(go.Bar(
        x=["A", "B", "C", "D"],
        y=[10, 25, 15, 30],
        name="Bar",
        customdata=[
            {"group": "A"},
            {"group": "B"},
            {"group": "C"},
            {"group": "D"},
        ],
    ))
    fig.update_layout(title="Bar Plot")
    return fig


def make_line():
    fig = go.Figure()
    fig.add_trace(go.Scatter(
        x=[1, 2, 3, 4, 5],
        y=[2, 3, 2.5, 4, 3.5],
        mode="lines+markers",
        name="Line",
    ))
    fig.update_layout(title="Line Plot")
    return fig


def make_heatmap():
    fig = go.Figure()
    fig.add_trace(go.Heatmap(
        z=[
            [1, 20, 30],
            [20, 1, 60],
            [30, 60, 1],
        ],
        x=["A", "B", "C"],
        y=["X", "Y", "Z"],
        name="Heatmap",
    ))
    fig.update_layout(title="Heatmap")
    return fig


def make_box():
    fig = go.Figure()
    fig.add_trace(go.Box(
        y=[1, 2, 2, 3, 4, 8],
        name="Box A",
    ))
    fig.add_trace(go.Box(
        y=[2, 3, 3, 4, 5, 9],
        name="Box B",
    ))
    fig.update_layout(title="Box Plot")
    return fig


def make_3d_scatter():
    fig = go.Figure()
    fig.add_trace(go.Scatter3d(
        x=[1, 2, 3, 4],
        y=[2, 1, 4, 3],
        z=[3, 5, 2, 6],
        mode="markers",
        name="3D points",
    ))
    fig.update_layout(title="3D Scatter")
    return fig


def event_to_dict(evt):
    return {
        "event_type": evt.type,
        "points": [point.to_dict() for point in getattr(evt, "points", [])],
        "point": None if getattr(evt, "point", None) is None else evt.point.to_dict(),
        "range": getattr(evt, "range", None),
        "lasso_points": getattr(evt, "lasso_points", None),
        "payload": getattr(evt, "payload", None),
    }


def on_click(evt: PlotClickData):
    return event_to_dict(evt)


def on_select(evt: PlotSelectData):
    return event_to_dict(evt)


def on_hover(evt: PlotHoverData):
    return event_to_dict(evt)


def on_relayout(evt: PlotRelayoutData):
    return event_to_dict(evt)


def on_double_click(evt: PlotDoubleClickData):
    return event_to_dict(evt)


def add_plot_tab(name: str, figure):
    with gr.Tab(name):
        plot = InteractivePlot(
            value=figure,
            label=name,
        )

        with gr.Row():
            clicked_json = gr.JSON(label="Click")
            selected_json = gr.JSON(label="Select")

        with gr.Row():
            hover_json = gr.JSON(label="Hover")
            relayout_json = gr.JSON(label="Relayout")

        double_click_json = gr.JSON(label="Double click")

        plot.click(fn=on_click, inputs=None, outputs=clicked_json)
        plot.select(fn=on_select, inputs=None, outputs=selected_json)
        plot.hover(fn=on_hover, inputs=None, outputs=hover_json)
        plot.relayout(fn=on_relayout, inputs=None, outputs=relayout_json)
        plot.double_click(fn=on_double_click, inputs=None, outputs=double_click_json)


with gr.Blocks() as demo:
    gr.Markdown("# InteractivePlot Test Gallery")

    with gr.Tabs():
        add_plot_tab("Scatter", make_scatter())
        add_plot_tab("Bar", make_bar())
        add_plot_tab("Line", make_line())
        add_plot_tab("Heatmap", make_heatmap())
        add_plot_tab("Box", make_box())
        add_plot_tab("3D Scatter", make_3d_scatter())


if __name__ == "__main__":
    demo.launch()
```
""", elem_classes=["md-custom"], header_links=True)


    gr.Markdown("""
## `InteractivePlot`

### Initialization
""", elem_classes=["md-custom"], header_links=True)

    gr.ParamViewer(value=_docs["InteractivePlot"]["members"]["__init__"], linkify=[])


    gr.Markdown("### Events")
    gr.ParamViewer(value=_docs["InteractivePlot"]["events"], linkify=['Event'])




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
""", elem_classes=["md-custom", "InteractivePlot-user-fn"], header_links=True)




    demo.load(None, js=r"""function() {
    const refs = {};
    const user_fn_refs = {
          InteractivePlot: [], };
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
