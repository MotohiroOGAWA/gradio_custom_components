from __future__ import annotations

from typing import Any

from gradio.events import EventData


class PlotPointData:
    def __init__(self, data: dict[str, Any]):
        self.curve_number = data.get("curve_number")
        self.point_number = data.get("point_number")
        self.point_index = data.get("point_index")
        self.x = data.get("x")
        self.y = data.get("y")
        self.z = data.get("z")
        self.label = data.get("label")
        self.value = data.get("value")
        self.customdata = data.get("customdata")
        self.text = data.get("text")
        self.name = data.get("name")
        self.full_data_name = data.get("full_data_name")

    def to_dict(self) -> dict[str, Any]:
        return self.__dict__


class PlotEventData(EventData):
    def __init__(self, target, data: dict[str, Any] | None):
        super().__init__(target, data or {})

        self.type = (data or {}).get("type")
        self.payload = (data or {}).get("payload", {})

        point_dicts = self.payload.get("points", [])
        self.points = [PlotPointData(point) for point in point_dicts]

        self.range = self.payload.get("range")
        self.lasso_points = self.payload.get("lasso_points")

    @property
    def point(self) -> PlotPointData | None:
        if not self.points:
            return None
        return self.points[0]


class PlotClickData(PlotEventData):
    pass


class PlotSelectData(PlotEventData):
    pass


class PlotHoverData(PlotEventData):
    pass


class PlotRelayoutData(EventData):
    def __init__(self, target, data: dict[str, Any] | None):
        super().__init__(target, data or {})

        self.type = (data or {}).get("type")
        self.payload = (data or {}).get("payload", {})


class PlotDoubleClickData(EventData):
    def __init__(self, target, data: dict[str, Any] | None):
        super().__init__(target, data or {})

        self.type = (data or {}).get("type")
        self.payload = (data or {}).get("payload", {})