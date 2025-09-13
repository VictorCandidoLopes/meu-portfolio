import plotly.graph_objects as go
import plotly.express as px
import json

# Data from the provided JSON
data = [
  {
    "recurso": "Timers Pomodoro",
    "categoria": "Foco e Atenção", 
    "eficacia": 78
  },
  {
    "recurso": "Redução de Distrações",
    "categoria": "Foco e Atenção",
    "eficacia": 65
  },
  {
    "recurso": "Gamificação",
    "categoria": "Motivação",
    "eficacia": 40
  },
  {
    "recurso": "Feedback Visual Imediato",
    "categoria": "Organização",
    "eficacia": 85
  },
  {
    "recurso": "Limitação de Opções",
    "categoria": "Organização", 
    "eficacia": 72
  },
  {
    "recurso": "Reforço Positivo",
    "categoria": "Motivação",
    "eficacia": 68
  },
  {
    "recurso": "Interface Visual Simplificada",
    "categoria": "Organização",
    "eficacia": 60
  },
  {
    "recurso": "Sons Ambiente Focalizados",
    "categoria": "Foco e Atenção",
    "eficacia": 55
  }
]

# Define color mapping for categories using brand colors
color_map = {
    "Foco e Atenção": "#1FB8CD",  # Strong cyan
    "Organização": "#DB4545",     # Bright red  
    "Motivação": "#2E8B57"        # Sea green
}

# Abbreviate resource names to fit 15 character limit
resource_abbrev = {
    "Timers Pomodoro": "Timer Pomodoro",
    "Redução de Distrações": "Red. Distrações", 
    "Gamificação": "Gamificação",
    "Feedback Visual Imediato": "Feedback Visual",
    "Limitação de Opções": "Limit. Opções",
    "Reforço Positivo": "Reforço Posit.",
    "Interface Visual Simplificada": "Interface Simpl",
    "Sons Ambiente Focalizados": "Sons Ambiente"
}

# Prepare data for plotting
recursos = [resource_abbrev[item["recurso"]] for item in data]
eficacia = [item["eficacia"] for item in data]
categorias = [item["categoria"] for item in data]
colors = [color_map[cat] for cat in categorias]

# Create horizontal bar chart
fig = go.Figure()

for categoria in ["Foco e Atenção", "Organização", "Motivação"]:
    cat_data = [item for item in data if item["categoria"] == categoria]
    cat_recursos = [resource_abbrev[item["recurso"]] for item in cat_data]
    cat_eficacia = [item["eficacia"] for item in cat_data]
    
    fig.add_trace(go.Bar(
        y=cat_recursos,
        x=cat_eficacia,
        name=categoria,
        orientation='h',
        marker_color=color_map[categoria],
        text=[f"{val}%" for val in cat_eficacia],
        textposition='outside',
        cliponaxis=False
    ))

# Update layout
fig.update_layout(
    title="Eficácia de Recursos para Apps TDAH",
    xaxis_title="Eficácia (%)",
    yaxis_title="Recursos",
    legend=dict(orientation='h', yanchor='bottom', y=1.05, xanchor='center', x=0.5),
    barmode='group'
)

# Update axes
fig.update_xaxes(range=[0, 100], ticksuffix="%")
fig.update_yaxes(categoryorder="total ascending")

# Save the chart
fig.write_image("adhd_app_effectiveness.png")