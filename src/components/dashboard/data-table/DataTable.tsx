import { useState, type ReactNode } from 'react';
import {
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type Table as TTable,
  type VisibilityState,
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { cn } from '@/utils/cn';
import { Button } from '../ui/shadcn/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/shadcn/table';
import { DataTableToolbar } from './toolbar';

type TFilter = {
  columnId: string;
  title: string;
  options: { label: string; value: string }[];
};

type TDataTableProps<TData> = {
  columns: ColumnDef<TData>[];
  data: TData[];
  searchKey?: string;
  searchPlaceholder?: string;
  filters?: TFilter[];
  /** Filtros que arrancan puestos (p. ej. solo activos). */
  initialFilters?: ColumnFiltersState;
  /** Cuántas filas se ven antes de «Cargar más» (el panel no usa páginas numeradas). */
  pageSize?: number;
  enableRowSelection?: boolean;
  /** Barra flotante con acciones para las filas elegidas. */
  bulkActions?: (table: TTable<TData>) => ReactNode;
  emptyText?: string;
  /** Sin barra de búsqueda ni filtros. */
  hideToolbar?: boolean;
};

// Tabla del panel con el acabado de la referencia: búsqueda, filtros, columnas ordenables y visibles,
// selección de filas y menú por fila. En vez de páginas numeradas, «Cargar más» (rutas-frontend.md).
export const DataTable = <TData,>({
  columns,
  data,
  searchKey,
  searchPlaceholder,
  filters,
  initialFilters = [],
  pageSize = 10,
  enableRowSelection = false,
  bulkActions,
  emptyText = 'Sin resultados.',
  hideToolbar = false,
}: TDataTableProps<TData>) => {
  const [rowSelection, setRowSelection] = useState({});
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>(initialFilters);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [visible, setVisible] = useState(pageSize);

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    state: { sorting, rowSelection, columnFilters, columnVisibility },
    enableRowSelection,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
  });

  const rows = table.getRowModel().rows;
  const shown = rows.slice(0, visible);

  return (
    <div className={cn('flex flex-1 flex-col gap-4', bulkActions && 'max-sm:has-[div[role="toolbar"]]:mb-16')}>
      {!hideToolbar && <DataTableToolbar table={table} searchKey={searchKey} searchPlaceholder={searchPlaceholder} filters={filters} />}
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="group/row">
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    colSpan={header.colSpan}
                    className={cn(
                      'bg-background group-hover/row:bg-muted group-data-[state=selected]/row:bg-muted',
                      header.column.columnDef.meta?.className,
                      header.column.columnDef.meta?.thClassName,
                    )}
                  >
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {shown.length ? (
              shown.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'} className="group/row">
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className={cn(
                        'bg-background group-hover/row:bg-muted group-data-[state=selected]/row:bg-muted',
                        cell.column.columnDef.meta?.className,
                        cell.column.columnDef.meta?.tdClassName,
                      )}
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">
                  {emptyText}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <span className="cifra">
          {enableRowSelection && table.getFilteredSelectedRowModel().rows.length > 0
            ? `${table.getFilteredSelectedRowModel().rows.length} de ${rows.length} seleccionados`
            : `Mostrando ${shown.length} de ${rows.length}`}
        </span>
        {rows.length > visible && (
          <Button variant="outline" size="sm" onClick={() => setVisible((value) => value + pageSize)}>
            Cargar más
          </Button>
        )}
      </div>
      {bulkActions?.(table)}
    </div>
  );
};
