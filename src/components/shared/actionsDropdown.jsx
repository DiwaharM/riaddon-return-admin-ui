import React from "react";
import styles from './channel1.module.scss'

const ActionsDropdown = ({ itemId, handleEdit, handleDelete }) => {
  const handleDropdownClick = (e) => {
    e.stopPropagation(); // Prevents the table row click event from triggering
  };

  return (
    <div className="actions-dropdown" onClick={handleDropdownClick}>
      <div className={styles.actionsdropdown}>
        <button onClick={() => handleEdit(itemId)} className="Edit-Button">View</button>
        <button className="Delete-Button" onClick={() => handleDelete(itemId)}>Delete</button>
      </div>
    </div>
  );
};

export default ActionsDropdown;
