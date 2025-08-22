import ContactItem from "./ContactItem.jsx";
import styles from "./contactsList.module.css";
function contactsList({ contacts, deleteHandler }) {
  return (
    <div className={styles.container}>
      <h3>Contact List</h3>
      {contacts.length ? (
        <ul className={styles.contacts}>
          {contacts.map((contact) => (
            <ContactItem
              key={contact.id}
              data={contact}
              deleteHandler={deleteHandler}
            />
          ))}
        </ul>
      ) : (
        <p className={styles.message}>No contacts yet!</p>
      )}
    </div>
  );
}

export default contactsList;
