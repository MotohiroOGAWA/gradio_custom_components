
# `gradio_msentityviewer`
<img alt="Static Badge" src="https://img.shields.io/badge/version%20-%200.1.0%20-%20orange">  

A Gradio table viewer for msentity datasets with an interactive spectrum window.

## Initial view configuration

The component follows the width of its Gradio parent by default. `width` and
`height` accept pixel integers or CSS dimension strings. Visible columns and the
initial page can also be selected by the application developer.

```python
MSEntityViewer(
    dataset,
    page_size=50,
    initial_page=2,  # one-based
    initial_columns=["Name", "PrecursorMZ", "IonMode"],
    width="80vw",   # None means 100% of the parent
    height=600,      # None means automatic height
)
```

With `initial_columns=None` (the default), every metadata column is checked and
visible. Users can toggle all columns or individual columns from the Columns
menu.

Like a Gradio Dataframe, the component can be created empty and used as an
event output later:

```python
viewer = MSEntityViewer(value=None, page_size=20)

# The callback may return any MSDataset. Returning another dataset later
# replaces the current table and spectrum source.
load_button.click(load_dataset, inputs=dataset_name, outputs=viewer)
```

See `demo/dynamic_app.py` for a runnable load-and-replace example. The default
label is `None`, so no label row is reserved unless `label=` is supplied.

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
    MSEntityViewer(dataset, label="Mass spectra")

if __name__ == "__main__":
    demo.launch()


```

## `MSEntityViewer`

### Initialization

<table>
<thead>
<tr>
<th align="left">name</th>
<th align="left" style="width: 25%;">type</th>
<th align="left">default</th>
<th align="left">description</th>
</tr>
</thead>
<tbody>
<tr>
<td align="left"><code>value</code></td>
<td align="left" style="width: 25%;">

```python
Any
```

</td>
<td align="left"><code>value = None</code></td>
<td align="left">None</td>
</tr>

<tr>
<td align="left"><code>label</code></td>
<td align="left" style="width: 25%;">

```python
str | I18nData | None
```

</td>
<td align="left"><code>value = None</code></td>
<td align="left">None</td>
</tr>

<tr>
<td align="left"><code>info</code></td>
<td align="left" style="width: 25%;">

```python
str | I18nData | None
```

</td>
<td align="left"><code>value = None</code></td>
<td align="left">None</td>
</tr>

<tr>
<td align="left"><code>show_label</code></td>
<td align="left" style="width: 25%;">

```python
bool | None
```

</td>
<td align="left"><code>value = None</code></td>
<td align="left">None</td>
</tr>

<tr>
<td align="left"><code>container</code></td>
<td align="left" style="width: 25%;">

```python
bool
```

</td>
<td align="left"><code>value = True</code></td>
<td align="left">None</td>
</tr>

<tr>
<td align="left"><code>scale</code></td>
<td align="left" style="width: 25%;">

```python
int | None
```

</td>
<td align="left"><code>value = None</code></td>
<td align="left">None</td>
</tr>

<tr>
<td align="left"><code>min_width</code></td>
<td align="left" style="width: 25%;">

```python
int | None
```

</td>
<td align="left"><code>value = None</code></td>
<td align="left">None</td>
</tr>

<tr>
<td align="left"><code>interactive</code></td>
<td align="left" style="width: 25%;">

```python
bool | None
```

</td>
<td align="left"><code>value = None</code></td>
<td align="left">None</td>
</tr>

<tr>
<td align="left"><code>visible</code></td>
<td align="left" style="width: 25%;">

```python
bool | Literal['hidden']
```

</td>
<td align="left"><code>value = True</code></td>
<td align="left">None</td>
</tr>

<tr>
<td align="left"><code>elem_id</code></td>
<td align="left" style="width: 25%;">

```python
str | None
```

</td>
<td align="left"><code>value = None</code></td>
<td align="left">None</td>
</tr>

<tr>
<td align="left"><code>elem_classes</code></td>
<td align="left" style="width: 25%;">

```python
list[str] | str | None
```

</td>
<td align="left"><code>value = None</code></td>
<td align="left">None</td>
</tr>

<tr>
<td align="left"><code>render</code></td>
<td align="left" style="width: 25%;">

```python
bool
```

</td>
<td align="left"><code>value = True</code></td>
<td align="left">None</td>
</tr>

<tr>
<td align="left"><code>key</code></td>
<td align="left" style="width: 25%;">

```python
int | str | tuple[int | str, ...] | None
```

</td>
<td align="left"><code>value = None</code></td>
<td align="left">None</td>
</tr>

<tr>
<td align="left"><code>preserved_by_key</code></td>
<td align="left" style="width: 25%;">

```python
list[str] | str | None
```

</td>
<td align="left"><code>value = "value"</code></td>
<td align="left">None</td>
</tr>

<tr>
<td align="left"><code>load_fn</code></td>
<td align="left" style="width: 25%;">

```python
Callable | None
```

</td>
<td align="left"><code>value = None</code></td>
<td align="left">None</td>
</tr>

<tr>
<td align="left"><code>every</code></td>
<td align="left" style="width: 25%;">

```python
Timer | float | None
```

</td>
<td align="left"><code>value = None</code></td>
<td align="left">None</td>
</tr>

<tr>
<td align="left"><code>inputs</code></td>
<td align="left" style="width: 25%;">

```python
Component | Sequence[Component] | set[Component] | None
```

</td>
<td align="left"><code>value = None</code></td>
<td align="left">None</td>
</tr>
</tbody></table>


### Events

| name | description |
|:-----|:------------|
| `change` |  |
| `select` |  |



### User function

The impact on the users predict function varies depending on whether the component is used as an input or output for an event (or both).

- When used as an Input, the component only impacts the input signature of the user function.
- When used as an output, the component only impacts the return signature of the user function.

The code snippet below is accurate in cases where the component is used as both an input and an output.

- **As output:** Is passed, the preprocessed input data sent to the user's function in the backend.
- **As input:** Should return, the output data received by the component from the user's function in the backend.

 ```python
 def predict(
     value: Any
 ) -> Any:
     return value
 ```
 
