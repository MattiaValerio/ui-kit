/**
 * @mattiavalerio/ui-kit/data-grid: DataGrid di MUI X con lo stile della libreria.
 * Richiede: npm install @mui/x-data-grid
 */
import { DataGrid, type DataGridProps, type GridValidRowModel } from '@mui/x-data-grid';
import { itIT } from '@mui/x-data-grid/locales';

export * from '@mui/x-data-grid';
export { itIT as dataGridItIT } from '@mui/x-data-grid/locales';

/** Testi italiani del DataGrid */
export const dataGridLocaleText = itIT.components.MuiDataGrid.defaultProps.localeText;

export type DataTableProps<R extends GridValidRowModel = GridValidRowModel> = DataGridProps<R>;

/**
 * DataGrid con default pronti: testi in italiano, paginazione 10/25/50,
 * nessuna selezione al click sulla riga. Tutte le prop del DataGrid restano disponibili.
 */
export function DataTable<R extends GridValidRowModel = GridValidRowModel>({ localeText, initialState, ...props }: DataTableProps<R>) {
  return (
    <DataGrid<R>
      disableRowSelectionOnClick
      pageSizeOptions={[10, 25, 50]}
      initialState={{ pagination: { paginationModel: { pageSize: 10 } }, ...initialState }}
      localeText={{ ...dataGridLocaleText, ...localeText }}
      {...props}
    />
  );
}
