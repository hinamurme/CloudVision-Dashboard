# CNAPP Dashboard

A dynamic cloud security dashboard. Users can add, remove, select and search widgets. All changes stay saved after a browser refresh.

**Live demo:** https://cloud-vision-dashboard.vercel.app

**Built with:** Next.js (App Router), React, JavaScript, Redux Toolkit, React Redux, Tailwind CSS, Lucide React and LocalStorage.

## Run locally

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
git clone https://github.com/hinamurme/CloudVision-Dashboard.git
cd CloudVision-Dashboard
npm install
npm run dev
```

Open http://localhost:3000.

If you received a zip file, extract it, open a terminal in the extracted folder (the one with `package.json`), and start from `npm install`.

Production build:

```bash
npm run build
npm start
```

Internet access is needed for `npm install` and to download the Poppins font the first time the app runs or builds.

## Features

| Feature | How to use it |
| --- | --- |
| Add widget | Click **Add Widget**, choose a category tab, click **Create new widget**, enter the name and text, then click **Confirm**. |
| Remove widget | Click the cross icon, or uncheck the widget in the **Add Widget** panel. |
| Show a widget again | Check it in the **Add Widget** panel, then click **Confirm**. |
| Search | Type a widget name in the search bar. Search covers the widgets currently shown on the dashboard. |
| Saved changes | Refresh the page. Your changes are still there. |
| Reset | Open the three-dot menu and click **Reset dashboard**. |

The time range menu only changes its label, because the sample data has no dates.

## Project structure

```text
src/
  app/
    layout.js               Font, page title and StoreProvider
    page.js                 Shows the Dashboard
    globals.css             Tailwind and project colours
  components/
    Dashboard.jsx           Main page: load/save, search filter and modal
    Header.jsx              Top bar
    SearchBar.jsx           Search input
    Toolbar.jsx             Dashboard title and buttons
    Dropdown.jsx            Reusable icon button with a small menu
    Category.jsx            One category with its widgets
    Widget.jsx              One widget card with the cross icon
    WidgetContent.jsx       Chooses a chart or text for the widget
    DonutChart.jsx          Donut chart (SVG)
    BarChart.jsx            Coloured bar
    ChartLegend.jsx         Labels used by both charts
    Modal.jsx               Reusable side panel
    AddWidgetModal.jsx      Category tabs, checkboxes and Confirm
    NewWidgetForm.jsx       Widget name and text inputs
    StoreProvider.jsx       Connects the Redux store to the app
  redux/
    store.js                Creates the Redux store
    widgetSlice.js          State and actions
    localStorage.js         Reads and saves the dashboard
  data/
    dashboardData.json      Default categories and widgets
```

## JSON structure

`dashboardData.json` has a list of categories. Each category has a list of widgets.

```json
{
  "id": "cspm",
  "name": "CSPM Executive Dashboard",
  "tabName": "CSPM",
  "widgets": [
    {
      "id": "cspm-1",
      "name": "Cloud Accounts",
      "text": "2 connected and 2 not connected accounts.",
      "categoryId": "cspm",
      "isVisible": true,
      "chart": {
        "type": "donut",
        "total": 2,
        "totalLabel": "Total",
        "items": [
          { "label": "Connected", "value": 2, "color": "#5478ff" },
          { "label": "Not Connected", "value": 2, "color": "#dfe8ff" }
        ]
      }
    }
  ]
}
```

- `tabName` is the short name shown on the tab in the Add Widget panel.
- `isVisible` decides whether the widget is shown on the dashboard.
- `chart` is optional. Its `type` is `donut`, `bar` or `empty`. Without a chart, the widget shows its `text`.
- `hideWhenEmpty` hides a category until it has a visible widget. The Ticket category uses it.

## How Redux Toolkit is used

Components read data with `useSelector` and change it with `useDispatch`.

| Action | What it does |
| --- | --- |
| `loadDashboard` | Loads saved data from LocalStorage when the app starts. |
| `resetDashboard` | Goes back to the default widgets from the JSON file. |
| `addWidget` | Adds a new widget to its category. |
| `removeWidget` | Sets `isVisible` to `false` for one widget. |
| `updateSelectedWidgets` | Updates `isVisible` for all widgets after Confirm. |

Example: click the cross icon → `dispatch(removeWidget(...))` → the store changes → React updates the dashboard → the change is saved.

## LocalStorage and hydration

The server cannot read LocalStorage. The first render therefore shows a loading message on both the server and the browser. After that, `useEffect` in `Dashboard.jsx` loads the saved data. This avoids a hydration mismatch.

Saved data is used instead of the JSON file. After editing the JSON file, use **Reset dashboard** to see your edits.
