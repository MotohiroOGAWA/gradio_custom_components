import gradio as gr
import pandas as pd
import plotly.graph_objects as go

from gradio_interactiveplot import InteractivePlot
from gradio_interactiveplot.events import PlotClickData, PlotHoverData


NODES = pd.DataFrame(
    {
        "node_id": [0, 1, 2, 3, 4],
        "name": ["Spec A", "Spec B", "Spec C", "Spec D", "Spec E"],
        "precursor_mz": [301.071, 315.087, 329.102, 343.118, 357.134],
        "x": [0.0, 1.2, 2.0, 0.8, 2.8],
        "y": [0.0, 1.0, -0.2, -1.1, 0.8],
    }
)

EDGES = pd.DataFrame(
    {
        "edge_id": [0, 1, 2, 3, 4],
        "source": [0, 0, 1, 2, 3],
        "target": [1, 3, 2, 4, 4],
        "score": [0.91, 0.76, 0.84, 0.69, 0.88],
        "matched_peaks": [12, 8, 10, 6, 11],
    }
)


def make_network_figure(
    selected_node_id: int | None = None,
    selected_edge_id: int | None = None,
) -> go.Figure:
    fig = go.Figure()

    # Edges
    for _, edge in EDGES.iterrows():
        edge_id = int(edge["edge_id"])
        source_id = int(edge["source"])
        target_id = int(edge["target"])

        source = NODES.loc[NODES["node_id"] == source_id].iloc[0]
        target = NODES.loc[NODES["node_id"] == target_id].iloc[0]

        is_selected_edge = selected_edge_id == edge_id
        is_related_to_selected_node = (
            selected_node_id is not None
            and selected_node_id in {source_id, target_id}
        )

        if is_selected_edge:
            edge_color = "red"
            edge_width = 5
        elif is_related_to_selected_node:
            edge_color = "orange"
            edge_width = 3
        else:
            edge_color = "#bbbbbb"
            edge_width = 2

        # Visible edge
        fig.add_trace(
            go.Scatter(
                x=[source["x"], target["x"]],
                y=[source["y"], target["y"]],
                mode="lines",
                line={
                    "color": edge_color,
                    "width": edge_width,
                },
                name=f"edge_{edge_id}",
                hoverinfo="skip",
                showlegend=False,
            )
        )

        # Invisible thick edge for click / hover
        fig.add_trace(
            go.Scatter(
                x=[source["x"], target["x"]],
                y=[source["y"], target["y"]],
                mode="lines",
                line={
                    "color": "rgba(0,0,0,0)",
                    "width": 22,
                },
                name=f"edge_click_{edge_id}",
                customdata=[
                    [edge_id, source_id, target_id, float(edge["score"])],
                    [edge_id, source_id, target_id, float(edge["score"])],
                ],
                hovertemplate=(
                    "edge_id=%{customdata[0]}<br>"
                    "source=%{customdata[1]}<br>"
                    "target=%{customdata[2]}<br>"
                    "score=%{customdata[3]}<extra></extra>"
                ),
                showlegend=False,
            )
        )

    # Nodes
    node_colors = []
    node_sizes = []
    node_line_colors = []
    node_line_widths = []

    for _, node in NODES.iterrows():
        node_id = int(node["node_id"])

        if selected_node_id == node_id:
            node_colors.append("red")
            node_sizes.append(26)
            node_line_colors.append("black")
            node_line_widths.append(3)
        else:
            node_colors.append("#d9ecff")
            node_sizes.append(20)
            node_line_colors.append("black")
            node_line_widths.append(2)

    fig.add_trace(
        go.Scatter(
            x=NODES["x"],
            y=NODES["y"],
            mode="markers+text",
            text=NODES["name"],
            textposition="top center",
            marker={
                "color": node_colors,
                "size": node_sizes,
                "line": {
                    "color": node_line_colors,
                    "width": node_line_widths,
                },
            },
            name="nodes",
            customdata=[
                [
                    int(row["node_id"]),
                    row["name"],
                    float(row["precursor_mz"]),
                ]
                for _, row in NODES.iterrows()
            ],
            hovertemplate=(
                "node_id=%{customdata[0]}<br>"
                "name=%{customdata[1]}<br>"
                "precursor_mz=%{customdata[2]}<extra></extra>"
            ),
            showlegend=False,
        )
    )

    fig.update_layout(
        title="Molecular network",
        template="plotly_white",
        hovermode="closest",
        clickmode="event+select",
        xaxis={
            "visible": False,
            "showgrid": False,
            "zeroline": False,
        },
        yaxis={
            "visible": False,
            "showgrid": False,
            "zeroline": False,
        },
        margin={"l": 20, "r": 20, "t": 50, "b": 20},
    )

    return fig


def make_node_table(selected_node_id: int | None = None):
    table = NODES[["node_id", "name", "precursor_mz"]].copy()

    def highlight(row):
        if selected_node_id is not None and int(row["node_id"]) == selected_node_id:
            return ["background-color: #ffe0e0; font-weight: bold"] * len(row)

        return [""] * len(row)

    return table.style.apply(highlight, axis=1)


def make_edge_table(
    selected_node_id: int | None = None,
    selected_edge_id: int | None = None,
):
    table = EDGES.copy()

    def highlight(row):
        source = int(row["source"])
        target = int(row["target"])
        edge_id = int(row["edge_id"])

        is_selected_edge = (
            selected_edge_id is not None
            and edge_id == selected_edge_id
        )

        is_related_to_selected_node = (
            selected_node_id is not None
            and selected_node_id in {source, target}
        )

        if is_selected_edge:
            return ["background-color: #ffe0e0; font-weight: bold"] * len(row)

        if is_related_to_selected_node:
            return ["background-color: #fff3cd"] * len(row)

        return [""] * len(row)

    return table.style.apply(highlight, axis=1)


def get_node_info(node_id: int | None, event_name: str):
    if node_id is None:
        return {
            "event": event_name,
            "selected_type": None,
            "selected_node_id": None,
        }

    row = NODES.loc[NODES["node_id"] == node_id].iloc[0]

    related_edges = EDGES[
        (EDGES["source"] == node_id)
        | (EDGES["target"] == node_id)
    ]

    return {
        "event": event_name,
        "selected_type": "node",
        "node_id": int(row["node_id"]),
        "name": row["name"],
        "precursor_mz": float(row["precursor_mz"]),
        "related_edge_ids": [
            int(edge_id)
            for edge_id in related_edges["edge_id"].tolist()
        ],
    }


def get_edge_info(edge_id: int | None, event_name: str):
    if edge_id is None:
        return {
            "event": event_name,
            "selected_type": None,
            "selected_edge_id": None,
        }

    row = EDGES.loc[EDGES["edge_id"] == edge_id].iloc[0]

    return {
        "event": event_name,
        "selected_type": "edge",
        "edge_id": int(row["edge_id"]),
        "source": int(row["source"]),
        "target": int(row["target"]),
        "score": float(row["score"]),
        "matched_peaks": int(row["matched_peaks"]),
    }


def update_selection(
    selected_node_id: int | None,
    selected_edge_id: int | None,
    event_info: dict,
):
    return (
        make_network_figure(
            selected_node_id=selected_node_id,
            selected_edge_id=selected_edge_id,
        ),
        make_node_table(
            selected_node_id=selected_node_id,
        ),
        make_edge_table(
            selected_node_id=selected_node_id,
            selected_edge_id=selected_edge_id,
        ),
        selected_node_id,
        selected_edge_id,
        event_info,
    )


def clear_selection():
    return update_selection(
        selected_node_id=None,
        selected_edge_id=None,
        event_info={"event": "clear_selection"},
    )


def on_network_click(evt: PlotClickData):
    point = evt.point

    if point is None or point.customdata is None:
        return clear_selection()

    customdata = point.customdata
    trace_name = str(point.name)

    if trace_name == "nodes":
        node_id = int(customdata[0])

        return update_selection(
            selected_node_id=node_id,
            selected_edge_id=None,
            event_info=get_node_info(
                node_id=node_id,
                event_name="network_node_click",
            ),
        )

    if trace_name.startswith("edge_click_"):
        edge_id = int(customdata[0])

        return update_selection(
            selected_node_id=None,
            selected_edge_id=edge_id,
            event_info=get_edge_info(
                edge_id=edge_id,
                event_name="network_edge_click",
            ),
        )

    return clear_selection()


def on_network_hover(evt: PlotHoverData):
    point = evt.point

    if point is None or point.customdata is None:
        return None

    customdata = point.customdata
    trace_name = str(point.name)

    if trace_name == "nodes":
        node_id = int(customdata[0])
        return get_node_info(
            node_id=node_id,
            event_name="network_node_hover",
        )

    if trace_name.startswith("edge_click_"):
        edge_id = int(customdata[0])
        return get_edge_info(
            edge_id=edge_id,
            event_name="network_edge_hover",
        )

    return {
        "event": "network_hover_unknown",
        "trace_name": trace_name,
    }


def on_node_table_select(evt: gr.SelectData):
    row_index = evt.index[0]
    node_id = int(NODES.iloc[row_index]["node_id"])

    return update_selection(
        selected_node_id=node_id,
        selected_edge_id=None,
        event_info=get_node_info(
            node_id=node_id,
            event_name="node_table_select",
        ),
    )


def on_edge_table_select(evt: gr.SelectData):
    row_index = evt.index[0]
    edge_id = int(EDGES.iloc[row_index]["edge_id"])

    return update_selection(
        selected_node_id=None,
        selected_edge_id=edge_id,
        event_info=get_edge_info(
            edge_id=edge_id,
            event_name="edge_table_select",
        ),
    )


with gr.Blocks() as demo:
    gr.Markdown("# Molecular Network Linked Selection Demo")

    selected_node_id = gr.State(None)
    selected_edge_id = gr.State(None)

    with gr.Row():
        with gr.Column(scale=2):
            network_plot = InteractivePlot(
                value=make_network_figure(),
                label="Molecular Network",
            )

        with gr.Column(scale=1):
            with gr.Tab("Nodes"):
                node_table = gr.DataFrame(
                    value=make_node_table(),
                    interactive=False,
                    label="Node table",
                )

            with gr.Tab("Edges"):
                edge_table = gr.DataFrame(
                    value=make_edge_table(),
                    interactive=False,
                    label="Edge table",
                )

    with gr.Row():
        selected_json = gr.JSON(label="Selected")
        hover_json = gr.JSON(label="Hovered")

    clear_button = gr.Button("Clear selection")

    network_plot.click(
        fn=on_network_click,
        inputs=None,
        outputs=[
            network_plot,
            node_table,
            edge_table,
            selected_node_id,
            selected_edge_id,
            selected_json,
        ],
    )

    network_plot.hover(
        fn=on_network_hover,
        inputs=None,
        outputs=hover_json,
    )

    node_table.select(
        fn=on_node_table_select,
        inputs=None,
        outputs=[
            network_plot,
            node_table,
            edge_table,
            selected_node_id,
            selected_edge_id,
            selected_json,
        ],
    )

    edge_table.select(
        fn=on_edge_table_select,
        inputs=None,
        outputs=[
            network_plot,
            node_table,
            edge_table,
            selected_node_id,
            selected_edge_id,
            selected_json,
        ],
    )

    clear_button.click(
        fn=clear_selection,
        inputs=None,
        outputs=[
            network_plot,
            node_table,
            edge_table,
            selected_node_id,
            selected_edge_id,
            selected_json,
        ],
    )


if __name__ == "__main__":
    demo.launch()