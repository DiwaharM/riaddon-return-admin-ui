import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { addDataToSearch, getAllEmailTemplateWithSearchPagination, getShopDetailsWithEmailId, updateEmailId, updateEmailTemplateUpdateStatus } from "./functionality";
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";
import NoDataFound from "../shared/no-data-found/noDataFound.component.jsx";
import { Icon } from "shell-mfe-package";
import { getRecurringPlanDetails } from "../Plans/functionality.js";
import './notification.css'

export default function ViewAllEmailTemplate() {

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
        isEditing: false,
        emailId: ''
    });
    const itemsPerPage = 5;

    const searchInputRef = useRef(null);
    const urlSearchParams = new URLSearchParams(search);
    const params = Object.fromEntries(urlSearchParams.entries());
    const searchText = params?.searchText || "";

    console.log(state?.data, "data");


    useEffect(() => {
        getRecurringPlanDetails(setState, navigate)
        getShopDetailsWithEmailId(setState)
        getAllEmailTemplateWithSearchPagination(state.currentPage, itemsPerPage, setState, searchText);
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




    const handleStatusToggle = async (id, currentStatus) => {

        const status = !currentStatus;
        updateEmailTemplateUpdateStatus(id, status, state.currentPage, itemsPerPage, setState, searchText);
        setState(prev => ({
            ...prev,
            data: prev.data.map(item =>
                item.id === id ? { ...item, status } : item
            ),
        }));
    };




    const handleEdit = (id) => {
        navigate('/update-emailTemplate/' + id);
    };

    const handleSearchKeyDown = (e) => {
        if (e.key === 'Enter') {
            const searchText = searchInputRef.current.value;
            addDataToSearch(navigate, 1, searchText);
        }
    };
    const handleEditClick = () => {
        setState(prev => ({ ...prev, isEditing: true }));

    };

    const handleUpdateClick = () => {
        updateEmailId(state.emailId, state.currentPage, itemsPerPage, setState, searchText);


    };
    return (
        <div className="view-all-page">
            <h2 className="header-subtitle-all">Notification</h2>
            <div className="admin-page-background">
                <div className="viewAll-boxShadow">
                    <div className="ri-sort-option">
                        <div className="search-bar-viewall">
                            <input
                                ref={searchInputRef}
                                defaultValue={searchText}
                                placeholder="Search by event"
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

                    {!searchText &&
                        <div className="send-option-box">
                            <div className="send-option-email">
                                <div className="ri-retrun-portal-title">
                                    <div>Sender Email</div>
                                    <div className="ri-portal-content" >
                                        <p>This Email ID will be used to send notifications to customers</p>
                                    </div>
                                </div>

                                <div className="email-button-div">
                                    {!state?.isEditing ? (
                                        <>
                                            <span>{state?.emailId}</span>
                                            <button onClick={handleEditClick} style={{ background: "none", border: "none", cursor: "pointer" }}>
                                                {/* Inline SVG for pencil icon */}
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="16"
                                                    height="16"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    className="feather feather-edit"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path d="M11 4H4a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-7" />
                                                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                                                </svg>
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <input
                                                className="editEmail"
                                                type="email"
                                                value={state.emailId}
                                                onChange={(e) => setState(prevState => ({ ...prevState, emailId: e.target.value }))}
                                            />
                                            <button className="updateButtonEmail" onClick={handleUpdateClick} style={{ marginLeft: "10px" }}>
                                                Update
                                            </button>
                                            <button className="updateButtonEmail" onClick={() => setState(prevState => ({ ...prevState, isEditing: false }))} style={{ marginLeft: "10px" }}>
                                                Cancel
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>}

                    {state?.data?.length > 0 ?
                        <div className="ri-viewall-table-div">
                            <div className="boxShadow">
                                <table>
                                    <thead className="ri-thead">
                                        <td className="ri-td-header-notification">Event</td>
                                        <td className="ri-td-header-notification">Description</td>
                                        <td className="ri-td-header-notification">Status</td>
                                        <td className="ri-td-header-notification">Actions</td>


                                    </thead>
                                    <tbody className="tbody">
                                        {state?.data && state?.data.length > 0 && state?.data.map(item => (
                                            <div className="ri-size-chart-name td-hover" key={item.id}>
                                                <div className="ri-notification-title">{item?.event}</div>
                                                <div className="ri-notification-title">{item?.description}</div>

                                                <div className="ri-notification-width">
                                                    <div className="toggle-switch ri-reason-Exchange">
                                                        <input
                                                            type="checkbox"
                                                            id={`toggle-status-${item._id}`}
                                                            className="toggle-input"
                                                            checked={item?.status}
                                                            onChange={() => handleStatusToggle(item._id, item.status)}
                                                        />
                                                        <label htmlFor={`toggle-status-${item._id}`} className="toggle-label">
                                                            <span className="toggle-label-text no">No</span>
                                                            <span className="toggle-label-text yes">Yes</span>
                                                        </label>
                                                    </div>
                                                </div>


                                                <div className="ri-delete-notification">
                                                    <div onClick={() => handleEdit(item._id)}
                                                        className="btn-edit"><Icon type={'editicon'} /></div>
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
                        </div> :
                        <div className='noDataInfo'>
                            <NoDataFound />
                        </div>}
                </div>
            </div>
            {state?.isLoading && <LoadingIcon />}

        </div>
    );
}
