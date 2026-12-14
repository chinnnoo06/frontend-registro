import { Link } from 'react-router';
import type { TAdminCompany } from '@/types/company';
import { Table } from '../ui/table/Table';
import { TableCell } from '../ui/table/TableCell';
import { TableHeaderCell } from '../ui/table/TableHeaderCell';
import { TableRow } from '../ui/table/TableRow';
import { CompanyStatusBadges } from './CompanyStatusBadges';

type TCompaniesTableProps = {
  companies: TAdminCompany[];
};

// Lista de empresas: razón social, RFC, estado y vencimiento.
export const CompaniesTable = ({ companies }: TCompaniesTableProps) => (
  <Table>
    <thead>
      <tr>
        <TableHeaderCell>Razón social</TableHeaderCell>
        <TableHeaderCell>RFC</TableHeaderCell>
        <TableHeaderCell>Estado</TableHeaderCell>
        <TableHeaderCell>Vencimiento</TableHeaderCell>
        <TableHeaderCell align="end">Trabajadores</TableHeaderCell>
        <TableHeaderCell>Alta</TableHeaderCell>
      </tr>
    </thead>
    <tbody>
      {companies.map((company) => (
        <TableRow key={company.id}>
          <TableCell>
            <Link to={`/admin/empresas/${company.id}`} className="block font-semibold text-ink underline-offset-4 hover:underline">{company.legalName}</Link>
            <span className="text-xs text-lead lg:text-xs">{company.tradeName} · {company.state}</span>
          </TableCell>
          <TableCell className="text-lead">{company.rfc}</TableCell>
          <TableCell><CompanyStatusBadges company={company} /></TableCell>
          <TableCell className={company.expiresAt ? '' : 'text-lead'}>{company.expiresAt ?? '—'}</TableCell>
          <TableCell align="end">{company.activeWorkers}</TableCell>
          <TableCell className="text-lead">{company.createdAt}</TableCell>
        </TableRow>
      ))}
    </tbody>
  </Table>
);
