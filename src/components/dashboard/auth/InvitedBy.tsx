type TInvitedByProps = {
  initials: string;
  company: string;
  text: string;
};

// Chip «Transportes del Bajío te invitó» arriba del título.
export const InvitedBy = ({ initials, company, text }: TInvitedByProps) => (
  <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-border bg-paper py-1 ps-1 pe-2.5 text-sm lg:text-sm">
    <span className="grid size-6 place-items-center rounded-full bg-ink text-[0.625rem] font-bold text-card lg:text-[0.625rem]">{initials}</span>
    <span className="font-semibold text-ink">{company}</span>
    <span className="text-lead">{text}</span>
  </div>
);
