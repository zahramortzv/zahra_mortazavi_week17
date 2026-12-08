
function ContactItem({
  contact,
  selected,
  onSelect,
  onEdit,
  onDelete,
}) {
  return (
    <li className="item">
      <input
        type="checkbox"
        className="item-check"
        aria-label="انتخاب"
        checked={selected}
        onChange={() => onSelect(contact.id)}
      />

      <span className="item-avatar">
        {contact.name[0]}
      </span>

      <b className="item-cell">
        {contact.name} {contact.lastName}
      </b>

      <span className="item-cell" dir="ltr">
        {contact.email}
      </span>

      <span className="item-cell" dir="ltr">
        {contact.phone}
      </span>

  
<div className="item-actions">
  <button
    className="icon-btn"
    title="ویرایش"
    aria-label="ویرایش"
    onClick={() => onEdit(contact)}
  >
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4" />
    </svg>
  </button>

  <button
    className="icon-btn del"
    title="حذف"
    aria-label="حذف"
    onClick={() => onDelete(contact)}
  >
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
    </svg>
  </button>
</div>

    </li>
  );
}

export default ContactItem;
