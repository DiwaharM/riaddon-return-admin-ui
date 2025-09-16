import React, { useState, useEffect, useRef } from 'react';
import './productSearch.css';
import { useLocation } from 'react-router-dom';
import { addDataToSearch, getAllProductsWithSkuAndTitle } from '../../Exchange/functionality';

const ProductTitleAndSkuComponent = ({ isOpen, onClose, title, actionBtn, selectedProducts }) => {
    const [selectedTitles, setSelectedTitles] = useState([]);
    const [productAndSku, setProductAndSku] = useState([]);

    const { search } = useLocation();
    const searchInputRef = useRef(null);
    const urlSearchParams = new URLSearchParams(search);
    const params = Object.fromEntries(urlSearchParams.entries());
    const searchText = params?.searchText || '';

    // Prepopulate selectedTitles based on selectedProducts prop
    useEffect(() => {
        if (selectedProducts?.length) {
            const preselected = selectedProducts.map(({ id, title }) => ({
                id,
                title,
                type: 'products',
            }));
            setSelectedTitles(preselected);
        }
    }, [selectedProducts]);

    // Fetch products on search text change
    useEffect(() => {
        getAllProductsWithSkuAndTitle(searchText, (data) => {
            const productsWithoutTypename = data?.map(({ __typename, ...rest }) => rest);
            setProductAndSku(productsWithoutTypename);
        });
    }, [searchText]);

    const handleClose = () => {
        onClose(false);
    };

    const handleSearchKeyDown = (e) => {
        if (e.key === 'Enter') {
            const newSearchText = searchInputRef.current.value;
            setProductAndSku([]);
            addDataToSearch(newSearchText, setProductAndSku);
            getAllProductsWithSkuAndTitle(newSearchText, (data) => {
                const productsWithoutTypename = data?.map(({ __typename, ...rest }) => rest);
                setProductAndSku(productsWithoutTypename);
            });
        }
    };

    const handleConfirm = () => {
        onClose(selectedTitles);
    };

    const handleTitleChange = (e, id) => {
        const { checked } = e.target;
        if (checked) {
            setSelectedTitles((prevSelectedTitles) => [
                ...prevSelectedTitles,
                { title: e.target.value, id, type: 'products' },
            ]);
        } else {
            setSelectedTitles((prevSelectedTitles) =>
                prevSelectedTitles.filter((item) => item.id !== id)
            );
        }
    };

    return (
        <div className={`dialog ${isOpen ? 'open' : ''}`}>
            <div className='dialog-Content-collections'>
                <div className='dialogHeader'>
                    <h3>{title}</h3>
                </div>
                <div className='downloadDiv'>
                    <input
                        ref={searchInputRef}
                        defaultValue={searchText}
                        placeholder='Search by Product Title'
                        onKeyDown={handleSearchKeyDown}
                    />
                </div>
                <div className='collectionsList1'>
                    {productAndSku?.map((item) => (
                        <label key={item.productId}>
                            <input
                                type='checkbox'
                                value={item.productTitle}
                                checked={selectedTitles.some((selected) => selected.id === item.productId)}
                                onChange={(e) => handleTitleChange(e, item.productId)}
                            />
                            {item.productTitle}
                        </label>
                    ))}
                </div>
                <div className='actionBox'>
                    <div>
                        <button className='saveBtn1c' onClick={handleConfirm}>
                            {actionBtn}
                        </button>
                    </div>
                    <div>
                        <button onClick={handleClose} className='cancelBtn1c'>
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductTitleAndSkuComponent;
