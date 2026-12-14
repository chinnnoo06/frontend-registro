// Entrada de bitácora (empresa del dueño y empresa en el panel del admin).

export type TAuditEntry = {
  id: string;
  when: string;
  who: string;
  action: string;
  detail: string;
  before?: string;
  after?: string;
};
