from __future__ import annotations

from typing import Any

from gradio.components.base import Component


class InteractivePlot(Component):
    EVENTS = [
        "change",
        "click",
        "select",
        "hover",
        "relayout",
        "double_click",
    ]
    

    def preprocess(self, payload: Any) -> Any:
        return payload

    def postprocess(self, value: Any) -> Any:
        if value is None:
            return None

        if hasattr(value, "to_plotly_json"):
            return value.to_plotly_json()

        return value

    def api_info(self) -> dict[str, Any]:
        return {
            "type": "object",
            "description": "A Plotly figure dictionary.",
        }

    def example_payload(self) -> dict[str, Any]:
        return {
            "data": [
                {
                    "x": [100, 150, 200],
                    "y": [0.2, 0.8, 0.5],
                    "mode": "markers",
                    "type": "scatter",
                    "name": "Peaks",
                }
            ],
            "layout": {
                "title": "Example Plot",
                "xaxis": {"title": "m/z"},
                "yaxis": {"title": "Intensity"},
            },
        }

    def example_value(self) -> dict[str, Any]:
        return self.example_payload()