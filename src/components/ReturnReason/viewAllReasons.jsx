import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { addDataToSearch, getAllReturnReasonWithSearchPagination, removeReturnReason, updateAllowExchange, updateAllowReturn, updateCollectPicture } from "./functionality";
import DeleteConfirm from "../shared/deleteconfirm.jsx";
import { getRecurringPlanDetails } from "../Plans/functionality.js";
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";
import NoDataFound from "../shared/no-data-found/noDataFound.component.jsx";
import { Icon } from "shell-mfe-package";

export default function ViewAllReasons() {

    const navigate = useNavigate();
    const { search } = useLocation();

    const [state, setState] = useState({
        data: [],
        currentPage: 1,
        showDropdown: null,
        showConfirmBox: false,
        deleteID: null,
        totalCount: 0,
        isLoading: false,
    });
    
    const itemsPerPage = 5;
    const searchInputRef = useRef(null);
    const urlSearchParams = new URLSearchParams(search);
    const params = Object.fromEntries(urlSearchParams.entries());
    const searchText = params?.searchText || "";
    useEffect(() => {
        getRecurringPlanDetails(setState,navigate)

        getAllReturnReasonWithSearchPagination(state.currentPage, itemsPerPage, setState, searchText);
    }, [search, state.currentPage]);

    const nextPage = () => {
        const totalPages = Math.ceil(state.totalCount / itemsPerPage);
        if (state.currentPage < totalPages) {
            setState(prev => ({ ...prev, currentPage: prev.currentPage + 1 }));
        }
    };

    const previousPage = () => {
        if (state.currentPage > 1) {
            setState(prev => ({ ...prev, currentPage: prev.currentPage - 1 }));
        }
    };

    const handleDeleteConfirmed = async () => {
         // Calculate how many items would be left after deletion
         const remainingItems = state?.totalCount - 1;
         const totalPages = Math.ceil(remainingItems / itemsPerPage);
         // Check if the current page will become invalid after deletion
         const newPage = state?.currentPage > totalPages ? state?.currentPage - 1 : state?.currentPage;
        await removeReturnReason(state.deleteID, newPage, itemsPerPage, setState, searchText);
        setState(prev => ({ ...prev, showConfirmBox: false,  currentPage: newPage, }));
    };

    const handleAllowExchangeToggle = async (id, currentStatus) => {

        const allowExchange = !currentStatus;
        updateAllowExchange(id, allowExchange, state.currentPage, itemsPerPage, setState, searchText);
        setState(prev => ({
            ...prev,
            data: prev.data.map(item =>
                item.id === id ? { ...item, allowExchange } : item
            ),
        }));
    };

    const handleAllowReturnToggle = async (id, currentStatus) => {

        const allowReturn = !currentStatus;

        await updateAllowReturn(id, allowReturn, state.currentPage, itemsPerPage, setState, searchText);

        setState(prev => ({
            ...prev,
            data: prev.data.map(item =>
                item.id === id ? { ...item, allowReturn } : item
            ),
        }));
    };



    const confirmDelete = (id) => {
        setState(prev => ({ ...prev, deleteID: id, showConfirmBox: true }));
    };

    const viewReason = (id) => {
        navigate('/view-reason/' + id);
    };

    const handleSearchKeyDown = (e) => {
        if (e.key === 'Enter') {
            const searchText = searchInputRef.current.value;
            addDataToSearch(navigate, 1, searchText);
        }
    };

    const handleChange = (id,event) => {
        console.log(id,collectionPictures)
        const collectionPictures = event.target.value;

        updateCollectPicture(id,collectionPictures,state.currentPage, itemsPerPage, setState, searchText)
      };

  



    return (
        <div className="view-all-page">
            <h2 className="header-subtitle-all">Return Reason</h2>

            <div className='ri-new-create-btn'>

                <Link to={'/return-reason'}> <button className="ri-create-buttons" > Add New</button></Link>
            </div>

            {state.showConfirmBox && (
                <DeleteConfirm
                    isOpen={state.showConfirmBox}
                    title={'Are you sure you want to delete?'}
                    actionBtn={'Delete'}
                    onClose={() => setState(prev => ({ ...prev, showConfirmBox: false }))}
                    onConfirm={() => handleDeleteConfirmed(state.deleteID)}
                />
            )}
            <div className="admin-page-background">
                <div className="viewAll-boxShadow">
                    <div className="ri-sort-option">
                        <div className="search-bar-viewall">
                            <input
                                ref={searchInputRef}
                                defaultValue={searchText}
                                placeholder="Search by reason label or reason"
                                onKeyDown={handleSearchKeyDown}
                            />
                            <svg
                                className="search-icon"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                        </div>
                    </div>
                    {state?.data?.length > 0 ? 
                    <div className="ri-viewall-table-div">
                        <div className="boxShadow">
                            <table>
                                <thead className="ri-thead">
                                    <td className="ri-td-header">Reason</td>
                                    <td className="ri-td-header">Reason Label</td>
                                    <td className="ri-td-header">Allow Return</td>
                                    <td className="ri-td-header">Allow Exchange</td>
                                    <td className="ri-td-header">Collect Photo</td>
                                    <td className="ri-td-header">Conditions</td>
                                    <td className="ri-td-header">Actions</td>


                                </thead>
                                <tbody className="tbody">
                                    {state?.data && state?.data.length > 0 && state?.data.map(item => (
                                        <div className="ri-size-chart-name td-hover" key={item.id}>
                                            <div className="ri-size-chart-title">{item?.reasonTitle}</div>
                                            <div className="ri-size-chart-title">{item?.reasonLabel}</div>

                                            <div className="ri-allowReturn-width">
                                                <div className="toggle-switch">
                                                    <input
                                                        type="checkbox"
                                                        id={`toggle-return-${item.id}`}
                                                        className="toggle-input"
                                                        checked={item?.allowReturn}
                                                        onChange={() => handleAllowReturnToggle(item.id, item.allowReturn)}
                                                    />
                                                    <label htmlFor={`toggle-return-${item.id}`} className="toggle-label">
                                                        <span className="toggle-label-text no">No</span>
                                                        <span className="toggle-label-text yes">Yes</span>
                                                    </label>
                                                </div>
                                            </div>

                                            <div className="ri-allowExchange-width">
                                                <div className="toggle-switch ri-reason-Exchange">
                                                    <input
                                                        type="checkbox"
                                                        id={`toggle-exchange-${item.id}`}
                                                        className="toggle-input"
                                                        checked={item?.allowExchange}
                                                        onChange={() => handleAllowExchangeToggle(item.id, item.allowExchange)}
                                                    />
                                                    <label htmlFor={`toggle-exchange-${item.id}`} className="toggle-label">
                                                        <span className="toggle-label-text no">No</span>
                                                        <span className="toggle-label-text yes">Yes</span>
                                                    </label>
                                                </div>
                                            </div>

                                            {/* <div className="ri-collect-photo">
                                                <select className="ri-collect-photo-select"
                                                 value={item?.collectionPictures}
                                                 onChange={(e) => handleChange(item?.id, e)}
                                                >
                                                    
                                                    <option value="no">No</option>
                                                    <option value="yes">Yes</option>

                                                </select>
                                            </div> */}
                                            <div className="ri-size-chart-title">{item?.collectionPictures}</div>

                                            <div className="ri-type-reason">{item?.type}</div>
                                            <div className="ri-delete-view">
                                            <div onClick={() => viewReason(item.id)}
                                                 className="btn-edit"><Icon type={'visibilityicon'} /></div>
                                                <div onClick={() => confirmDelete(item.id)}
                                                 className="btn-edit"><Icon type={'deleteicon'} /></div>
                                            </div>

                                        </div>
                                    ))}
                                </tbody>
                            </table>

                            <div className="pagination">
                                <button className="first-page-button" onClick={() => setState(prev => ({ ...prev, currentPage: 1 }))} disabled={state.currentPage === 1}>
                                    &#9664;&#9664;
                                </button>
                                <button className="prev-button" onClick={previousPage} disabled={state.currentPage === 1}>
                                    &#9664;
                                </button>
                                {state.totalCount > 0 && <span>Page {state.currentPage} of {Math.ceil(state.totalCount / itemsPerPage)}</span>}
                                <button className="next-button" onClick={nextPage} disabled={state.currentPage * itemsPerPage >= state.totalCount}>
                                    &#9654;
                                </button>
                                <button className="last-page-button" onClick={() => setState(prev => ({ ...prev, currentPage: Math.ceil(state.totalCount / itemsPerPage) }))} disabled={state.currentPage * itemsPerPage >= state.totalCount}>
                                    &#9654;&#9654;
                                </button>
                            </div>
                        </div>
                    </div>:
                     <div className='noDataInfo'>
                        <NoDataFound />
                    </div>}
                </div>
            </div>
            {state?.isLoading && <LoadingIcon/>}

        </div>
    );
}
