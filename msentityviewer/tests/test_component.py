import numpy as np
import pandas as pd
import pytest
from msentity import MSDataset, PeakSeries

from gradio_msentityviewer import MSEntityViewer


def test_postprocess_msentity_dataset():
    metadata = pd.DataFrame({"Name": ["A", "B"], "score": [1.5, np.nan]})
    peaks = PeakSeries(
        np.array([[10.0, 2.0], [20.0, 5.0], [30.0, 9.0]]),
        np.array([0, 2, 3]),
    )
    result = MSEntityViewer().postprocess(MSDataset(metadata, peaks, description="test"))

    assert result["columns"] == ["Name", "score"]
    assert result["rows"] == [{"Name": "A", "score": 1.5}, {"Name": "B", "score": None}]
    assert result["spectra"][0]["mz"] == [10.0, 20.0]
    assert result["spectra"][0]["intensity"] == [2.0, 5.0]
    assert result["description"] == "test"


def test_postprocess_dict_and_invalid_value():
    component = MSEntityViewer()
    assert component.postprocess({"rows": []}) == {"rows": []}
    with pytest.raises(TypeError):
        component.postprocess("not a dataset")


def test_page_size():
    assert MSEntityViewer(page_size=40).page_size == 40
    with pytest.raises(ValueError):
        MSEntityViewer(page_size=0)


def test_initial_view_options():
    component = MSEntityViewer(
        initial_page=2,
        initial_columns=["Name"],
        width="80vw",
        height=500,
    )
    assert component.initial_page == 2
    assert component.initial_columns == ["Name"]
    assert component.width == "80vw"
    assert component.height == 500


def test_only_requested_page_is_serialized():
    count = 55
    metadata = pd.DataFrame({"Name": [f"S{i}" for i in range(count)]})
    data = np.column_stack([np.arange(count, dtype=float), np.ones(count)])
    dataset = MSDataset(metadata, PeakSeries(data, np.arange(count + 1)))
    component = MSEntityViewer(page_size=20)

    first = component.postprocess(dataset)
    third = component._load_page({"_page_request": 2})

    assert len(first["rows"]) == 20
    assert len(first["spectra"]) == 20
    assert first["total_rows"] == 55
    assert first["total_pages"] == 3
    assert [row["Name"] for row in third["rows"]] == [f"S{i}" for i in range(40, 55)]
    assert third["row_offset"] == 40
