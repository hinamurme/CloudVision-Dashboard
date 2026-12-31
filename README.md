# CNAPP Dashboard

A dynamic cloud security dashboard. Users can add, remove, select and search widgets. All changes stay saved after a browser refresh.

**Built with:** Next.js (App Router), React, JavaScript, Redux Toolkit, React Redux, Tailwind CSS, Lucide React and LocalStorage.

## Run locally

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
git clone <your-repository-url>
cd frontend-dashboard
npm install
npm run dev
```

Open http://localhost:3000.

If you received a zip file, extract it, open a terminal in the `frontend-dashboard` folder, and start from `npm install`.

Production build:

```bash
npm run build
npm start
```

Internet access is needed for `npm install` and to download the Poppins font the first time the app runs or builds.

## Features

| Feature | How to use it |
| --- | --- |
| Add widget | Click **Add Widget**, fill in the name and text, and choose a category. |
| Remove widget | Click the cross icon on a widget. |
| Manage widgets | Click **Manage Widgets**, check or uncheck widgets, then click **Confirm**. A removed widget can be selected again here. |
| Search | Type a widget name in the search bar. Search covers the widgets currently shown on the dashboard. |
| Saved changes | Refresh the page. Your changes are still there. |

## Project structure

```text
src/
  app/
    layout.js               Font, page title and StoreProvider
    page.js                 Shows the Dashboard
    globals.css             Tailwind and project colours
  components/
    Dashboard.jsx           Main page: load/save, search filter and modals
    Header.jsx              Top bar
    SearchBar.jsx           Search input
    Category.jsx            One category with its widgets
    Widget.jsx              One widget card with the cross icon
    Modal.jsx               Reusable side panel
    ModalButtons.jsx        Reusable Cancel and submit buttons
    AddWidgetModal.jsx      Add widget form
    ManageWidgetsModal.jsx  Category tabs and checkboxes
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
      "text": "2 cloud accounts are connected and 2 accounts are not connected.",
      "categoryId": "cspm",
      "isVisible": true
    }
  ]
}
```

- `tabName` is the short name shown in Manage Widgets.
- `isVisible` decides whether the widget is shown on the dashboard.

## How Redux Toolkit is used

Components read data with `useSelector` and change it with `useDispatch`.

| Action | What it does |
| --- | --- |
| `loadDashboard` | Loads saved data from LocalStorage when the app starts. |
| `addWidget` | Adds a new widget to its category. |
| `removeWidget` | Sets `isVisible` to `false` for one widget. |
| `updateSelectedWidgets` | Updates `isVisible` for all widgets after Confirm. |

Example: click the cross icon → `dispatch(removeWidget(...))` → the store changes → React updates the dashboard → the change is saved.

## LocalStorage and hydration

The server cannot read LocalStorage. The first render therefore shows a loading message on both the server and the browser. After that, `useEffect` in `Dashboard.jsx` loads the saved data. This avoids a hydration mismatch.

Saved data is used instead of the JSON file. To see the default dashboard again, or your own edits to the JSON file, run this in the browser console and refresh:

```js
localStorage.removeItem("cnapp-dashboard");
```
