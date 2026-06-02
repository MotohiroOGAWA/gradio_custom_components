import gradio as gr
import pandas as pd
import plotly.graph_objects as go

from gradio_interactiveplot import InteractivePlot
from gradio_interactiveplot.events import PlotClickData, PlotHoverData


PEAKS = pd.DataFrame(
    {
        "peak_id": [0, 1, 2, 3, 4, 5],
        "mz": [91.054, 105.070, 121.065, 149.060, 177.055, 205.086],
        "intensity": [0.25, 0.55, 0.35, 1.00, 0.70, 0.42],
    }
)


def make_spectrum_figure(selected_peak_id: int | None = None) -> go.Figure:
    fig = go.Figure()

    for _, row in PEAKS.iterrows():
        peak_id = int(row["peak_id"])
        is_selected = selected_peak_id == peak_id

        color = "red" if is_selected else "black"
        width = 4 if is_selected else 2
        marker_size = 10 if is_selected else 6

        fig.add_trace(
            go.Scatter(
                x=[row["mz"], row["mz"]],
                y=[0, row["intensity"]],
                mode="lines+markers",
                line={"color": color, "width": width},
                marker={"color": color, "size": marker_size},
                name=f"peak_{peak_id}",
                customdata=[
                    {
                        "peak_id": peak_id,
                        "mz": float(row["mz"]),
                        "intensity": float(row["intensity"]),
                    },
                    {
                        "peak_id": peak_id,
                        "mz": float(row["mz"]),
                        "intensity": float(row["intensity"]),
                    },
                ],
                hovertemplate=(
                    "peak_id=%{customdata.peak_id}<br>"
                    "m/z=%{customdata.mz}<br>"
                    "intensity=%{customdata.intensity}<extra></extra>"
                ),
                showlegend=False,
            )
        )

    fig.update_layout(
        title="Mass spectrum",
        xaxis_title="m/z",
        yaxis_title="Intensity",
        template="plotly_white",
        hovermode="closest",
        margin={"l": 50, "r": 20, "t": 50, "b": 50},
    )

    return fig


def make_peak_table(selected_peak_id: int | None = None):
    table = PEAKS.copy()

    def highlight_selected(row):
        if selected_peak_id is not None and row["peak_id"] == selected_peak_id:
            return ["background-color: #ffe0e0; font-weight: bold"] * len(row)
        return [""] * len(row)

    return table.style.apply(highlight_selected, axis=1)


def get_peak_info(peak_id: int | None, event_name: str):
    if peak_id is None:
        return {"event": event_name, "selected_peak_id": None}

    row = PEAKS.loc[PEAKS["peak_id"] == peak_id].iloc[0]

    return {
        "event": event_name,
        "selected_peak_id": int(row["peak_id"]),
        "mz": float(row["mz"]),
        "intensity": float(row["intensity"]),
    }


def update_selection(peak_id: int | None, event_name: str):
    return (
        make_spectrum_figure(peak_id),
        make_peak_table(peak_id),
        peak_id,
        get_peak_info(peak_id, event_name),
    )


def on_plot_click(evt: PlotClickData):
    point = evt.point

    if point is None or point.customdata is None:
        return update_selection(None, "plot_click")

    peak_id = point.customdata.get("peak_id")

    return update_selection(int(peak_id), "plot_click")


def on_plot_hover(evt: PlotHoverData):
    point = evt.point

    if point is None or point.customdata is None:
        return None

    peak_id = point.customdata.get("peak_id")

    return get_peak_info(int(peak_id), "plot_hover")


def on_table_select(evt: gr.SelectData):
    row_index = evt.index[0]
    peak_id = int(PEAKS.iloc[row_index]["peak_id"])

    return update_selection(peak_id, "table_select")


with gr.Blocks() as demo:
    gr.Markdown("# Mass Spectrum Linked Selection Demo")

    selected_peak_id = gr.State(None)

    with gr.Row():
        with gr.Column(scale=2):
            spectrum_plot = InteractivePlot(
                value=make_spectrum_figure(),
                label="Spectrum",
            )

        with gr.Column(scale=1):
            peak_table = gr.DataFrame(
                value=make_peak_table(),
                interactive=False,
                label="Peaks",
            )

    with gr.Row():
        selected_json = gr.JSON(label="Selected peak")
        hover_json = gr.JSON(label="Hovered peak")

    spectrum_plot.click(
        fn=on_plot_click,
        inputs=None,
        outputs=[
            spectrum_plot,
            peak_table,
            selected_peak_id,
            selected_json,
        ],
    )

    spectrum_plot.hover(
        fn=on_plot_hover,
        inputs=None,
        outputs=hover_json,
    )

    peak_table.select(
        fn=on_table_select,
        inputs=None,
        outputs=[
            spectrum_plot,
            peak_table,
            selected_peak_id,
            selected_json,
        ],
    )


if __name__ == "__main__":
    demo.launch()