# Gradio Custom Components

A collection of custom Gradio components developed for interactive scientific and data visualization applications.

## Components

### InteractivePlot

An interactive Plotly-based Gradio component that supports:

* Plotly figure rendering
* Click events
* Hover events
* Selection events
* Relayout events
* Double-click events
* Custom event payloads and metadata

This component can be used for applications such as:

* Mass spectrum visualization
* Molecular network visualization
* Chemical structure exploration
* General scientific data analysis

## Installation

Install the InteractivePlot component directly from the repository:

```bash
pip install git+https://github.com/MotohiroOGAWA/gradio_custom_components.git#subdirectory=interactiveplot
```

For local development:

```bash
git clone https://github.com/MotohiroOGAWA/gradio_custom_components.git
cd gradio_custom_components/interactiveplot
pip install -e .
```

## Basic Usage

```python
from gradio_interactiveplot import InteractivePlot
from gradio_interactiveplot.events import PlotClickData
```

See the component-specific documentation for details:

```text
interactiveplot/
├── README.md
├── examples/
└── gradio_interactiveplot/
```

## Available Components

| Component       | Description                                                   |
| --------------- | ------------------------------------------------------------- |
| InteractivePlot | Interactive Plotly visualization component with event support |
