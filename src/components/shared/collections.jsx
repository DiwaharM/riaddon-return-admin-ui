import React, { useState, useEffect } from 'react';

const CollectionsConfirmBox = ({ isOpen, onClose, title, actionBtn, list, selectedTitleCollections }) => {
    const [selectedTitles, setSelectedTitles] = useState([]);

    // useEffect(() => {
    //     if (selectedTitleCollections) {
    //         const result = selectedTitleCollections
    //             .filter(item => item?.label !== '')
    //             .map(item => ({ title: item?.label, id: item?.value }));
    //         setSelectedTitles(result);
    //     }
    // }, [selectedTitleCollections]);

    const handleConfirm = () => {
        onClose(selectedTitles);
    };

    const handleClose = () => {
        onClose(false);
    };

    const handleTitleChange = (e, id) => {
        const { value, checked } = e.target;
        if (checked) {
            setSelectedTitles((prevSelectedTitles) => [...prevSelectedTitles, { title: value, id }]);
        } else {
            setSelectedTitles((prevSelectedTitles) =>
                prevSelectedTitles.filter((item) => item.title !== value)
            );
        }
    };

    return (
        <div className={`dialog ${isOpen ? 'open' : ''}`}>
            <div className='dialog-Content-collections'>
                <div className='dialogHeader'><h3>{title}</h3></div>

                <div className='collectionsList'>
                    {list.map((item, index) => (
                        <label key={index}>
                            <input
                                type='checkbox'
                                value={item.title}
                                checked={selectedTitles?.some((selected) => selected.title === item.title)}
                                onChange={(e) => handleTitleChange(e, item.id)}
                            />

                            {item.title}
                        </label>
                    ))}
                </div>

                <div className='actionBox'>
                    <div>
                        <button className='saveBtn1c' onClick={handleConfirm}>{actionBtn}</button>
                    </div>
                    <div>
                        <button onClick={handleClose} className='cancelBtn1c'>Cancel</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CollectionsConfirmBox;
