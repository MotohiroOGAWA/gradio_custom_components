<script lang="ts">
    import { onMount, afterUpdate } from "svelte";
    import type { Gradio } from "@gradio/utils";
    import Plotly from "plotly.js-dist-min";

    export let gradio: Gradio<{
        change: any;
        click: any;
        select: any;
        hover: any;
        relayout: any;
        double_click: any;
    }>;

    export let value: any = null;
    export let label: string | null = null;

    let plotDiv: HTMLDivElement;
    let lastFigureJson = "";

    let clickTimer: ReturnType<typeof setTimeout> | null = null;
    const doubleClickThresholdMs = 300;

    function normalizeFigure(value: any) {
        if (!value) {
            return {
                data: [],
                layout: {},
                config: {}
            };
        }

        if (typeof value === "string") {
            return JSON.parse(value);
        }

        return value;
    }

    function summarizePoint(point: any) {
        return {
            curve_number: point.curveNumber ?? null,
            point_number: point.pointNumber ?? null,
            point_index: point.pointIndex ?? null,
            x: point.x ?? null,
            y: point.y ?? null,
            z: point.z ?? null,
            label: point.label ?? null,
            value: point.value ?? null,
            customdata: point.customdata ?? null,
            text: point.text ?? null,
            name: point.data?.name ?? null,
            full_data_name: point.fullData?.name ?? null
        };
    }

    function summarizePoints(event: any) {
        return {
            points: (event?.points ?? []).map(summarizePoint),
            range: event?.range ?? null,
            lasso_points: event?.lassoPoints ?? null
        };
    }

    function clearListeners() {
        plotDiv.removeAllListeners?.("plotly_click");
        plotDiv.removeAllListeners?.("plotly_selected");
        plotDiv.removeAllListeners?.("plotly_hover");
        plotDiv.removeAllListeners?.("plotly_relayout");
        plotDiv.removeAllListeners?.("plotly_doubleclick");

        if (clickTimer !== null) {
            clearTimeout(clickTimer);
            clickTimer = null;
        }
    }

    function dispatchClickOrDoubleClick(event: any) {
        const payload = summarizePoints(event);

        if (clickTimer !== null) {
            clearTimeout(clickTimer);
            clickTimer = null;

            gradio.dispatch("double_click", {
                type: "double_click",
                payload: payload
            });

            return;
        }

        clickTimer = setTimeout(() => {
            gradio.dispatch("click", {
                type: "click",
                payload: payload
            });

            clickTimer = null;
        }, doubleClickThresholdMs);
    }

    async function renderPlot() {
        if (!plotDiv) return;

        const figure = normalizeFigure(value);

        await Plotly.react(
            plotDiv,
            figure.data ?? [],
            figure.layout ?? {},
            {
                responsive: true,
                ...(figure.config ?? {})
            }
        );

        clearListeners();

        plotDiv.on("plotly_click", (event: any) => {
            dispatchClickOrDoubleClick(event);
        });

        plotDiv.on("plotly_selected", (event: any) => {
            gradio.dispatch("select", {
                type: "select",
                payload: summarizePoints(event)
            });
        });

        plotDiv.on("plotly_hover", (event: any) => {
            gradio.dispatch("hover", {
                type: "hover",
                payload: summarizePoints(event)
            });
        });

        plotDiv.on("plotly_relayout", (event: any) => {
            gradio.dispatch("relayout", {
                type: "relayout",
                payload: event
            });
        });
    }

    onMount(renderPlot);

    afterUpdate(() => {
        const figure = normalizeFigure(value);
        const currentFigureJson = JSON.stringify(figure ?? {});

        if (currentFigureJson !== lastFigureJson) {
            lastFigureJson = currentFigureJson;
            renderPlot();
        }
    });
</script>

<div class="interactive-plot">
    {#if label}
        <div class="interactive-plot-label">{label}</div>
    {/if}

    <div bind:this={plotDiv} class="interactive-plot-body" />
</div>

<style>
.interactive-plot {
    width: 100%;
}

.interactive-plot-label {
    margin-bottom: 0.5rem;
    font-weight: 600;
}

.interactive-plot-body {
    width: 100%;
    min-height: 400px;
}
</style>