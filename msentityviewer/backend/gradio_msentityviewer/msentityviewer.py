from __future__ import annotations

import math
from datetime import date, datetime
from typing import Any

from gradio.components.base import Component


def _json_value(value: Any) -> Any:
    """Convert pandas/numpy scalar values to JSON-safe Python values."""
    if value is None:
        return None
    if hasattr(value, "item"):
        try:
            value = value.item()
        except (TypeError, ValueError):
            pass
    if isinstance(value, (datetime, date)):
        return value.isoformat()
    if isinstance(value, float) and (math.isnan(value) or math.isinf(value)):
        return None
    if isinstance(value, (str, int, float, bool)):
        return value
    if isinstance(value, dict):
        return {str(k): _json_value(v) for k, v in value.items()}
    if isinstance(value, (list, tuple)):
        return [_json_value(v) for v in value]
    if hasattr(value, "tolist"):
        return _json_value(value.tolist())
    return str(value)


class MSEntityViewer(Component):
    """Display an msentity MSDataset as a searchable spectrum table.

    Each row contains a spectrum button. Clicking it opens (or reuses) a separate
    browser window and switches that window to the selected mass spectrum.
    """

    EVENTS = ["change", "select"]

    def __init__(self, value: Any = None, *, page_size: int = 20, **kwargs: Any) -> None:
        if isinstance(page_size, bool) or not isinstance(page_size, int) or page_size < 1:
            raise ValueError("page_size must be a positive integer")
        self.page_size = page_size
        super().__init__(value=value, **kwargs)

    def preprocess(self, payload: Any) -> Any:
        return payload

    def postprocess(self, value: Any) -> dict[str, Any] | None:
        if value is None:
            return None
        if isinstance(value, dict):
            return _json_value(value)

        # Avoid a hard import at module load time so API/docs generation remains
        # usable even when msentity is installed after this package.
        try:
            from msentity import MSDataset
        except ImportError as exc:  # pragma: no cover - installation guard
            raise ImportError(
                "MSEntityViewer requires msentity. Install this package with its dependencies."
            ) from exc

        if not isinstance(value, MSDataset):
            raise TypeError("value must be an msentity.MSDataset, a compatible dict, or None")

        metadata = value.metadata.reset_index(drop=True)
        rows = [
            {str(key): _json_value(cell) for key, cell in row.items()}
            for row in metadata.to_dict(orient="records")
        ]
        spectra = []
        for index, spectrum in enumerate(value.peaks):
            spectra.append(
                {
                    "index": index,
                    "mz": _json_value(spectrum.mz),
                    "intensity": _json_value(spectrum.intensity),
                }
            )

        return {
            "columns": [str(column) for column in metadata.columns],
            "rows": rows,
            "spectra": spectra,
            "description": value.description,
            "attributes": _json_value(value.attributes),
            "tags": _json_value(value.tags),
        }

    def api_info(self) -> dict[str, Any]:
        return {"type": "object", "description": "Serialized msentity dataset."}

    def example_payload(self) -> dict[str, Any]:
        return {"index": 0, "metadata": {"Name": "Caffeine"}}

    def example_value(self) -> dict[str, Any]:
        return {
            "columns": ["Name", "PrecursorMZ", "IonMode"],
            "rows": [
                {"Name": "Caffeine", "PrecursorMZ": 195.0877, "IonMode": "POSITIVE"},
                {"Name": "Benzoic acid", "PrecursorMZ": 121.0295, "IonMode": "NEGATIVE"},
            ],
            "spectra": [
                {"index": 0, "mz": [55.0, 110.071, 138.066, 195.088], "intensity": [8, 24, 100, 62]},
                {"index": 1, "mz": [51.0, 77.039, 105.034, 121.03], "intensity": [12, 100, 48, 72]},
            ],
            "description": "Example mass spectra",
            "attributes": {},
            "tags": ["demo"],
        }
