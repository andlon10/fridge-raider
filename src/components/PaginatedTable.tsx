import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';

export type PaginatedColumn<Row> = {
  id: string;
  label: string;
  minWidth?: number;
  align?: 'left' | 'center' | 'right';
  renderCell: (row: Row) => ReactNode;
};

type PaginatedTableProps<Row> = {
  rows: Row[];
  columns: PaginatedColumn<Row>[];
  getRowId: (row: Row) => string;
  emptyMessage: string;
  ariaLabel: string;
  rowsPerPageOptions?: number[];
  initialRowsPerPage?: number;
};

export function PaginatedTable<Row>({
  rows,
  columns,
  getRowId,
  emptyMessage,
  ariaLabel,
  rowsPerPageOptions = [5, 10, 25],
  initialRowsPerPage = 5,
}: PaginatedTableProps<Row>) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(initialRowsPerPage);
  const maxPage = Math.max(0, Math.ceil(rows.length / rowsPerPage) - 1);
  const clampedPage = Math.min(page, maxPage);

  const visibleRows = useMemo(() => {
    const start = clampedPage * rowsPerPage;
    return rows.slice(start, start + rowsPerPage);
  }, [clampedPage, rows, rowsPerPage]);

  if (!rows.length) {
    return <p className="status">{emptyMessage}</p>;
  }

  return (
    <Paper variant="outlined" className="table-shell">
      <TableContainer>
        <Table aria-label={ariaLabel}>
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align ?? 'left'}
                  style={column.minWidth ? { minWidth: column.minWidth } : undefined}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {visibleRows.map((row) => (
              <TableRow hover key={getRowId(row)}>
                {columns.map((column) => (
                  <TableCell key={column.id} align={column.align ?? 'left'}>
                    {column.renderCell(row)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={rows.length}
        page={clampedPage}
        onPageChange={(_event, newPage) => setPage(Math.min(newPage, maxPage))}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(event) => {
          setRowsPerPage(Number.parseInt(event.target.value, 10));
          setPage(0);
        }}
        rowsPerPageOptions={rowsPerPageOptions}
      />
    </Paper>
  );
}
