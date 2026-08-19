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
