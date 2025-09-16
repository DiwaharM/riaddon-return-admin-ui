import { useEffect, useRef, useState } from "react";
import { createSearchParams, Link, useLocation, useNavigate } from 'react-router-dom';
import { addDataToSearch, getAllOrderDetailsWithSearchPagination } from "./functionality";
import DeleteConfirm from "../shared/deleteconfirm.jsx";
import { getRecurringPlanDetails } from "../Plans/functionality.js";
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";
import NoDataFound from "../shared/no-data-found/noDataFound.component.jsx";
import { Icon } from "shell-mfe-package";
import './order.css'

export default function ViewAllOrderDetails() {

    const navigate = useNavigate();
    const { search } = useLocation();
    const searchInputRef = useRef(null);
    const urlSearchParams = new URLSearchParams(search);
    const params = Object.fromEntries(urlSearchParams.entries());
    const searchText = params?.searchText || "";
    const pageNo = +params?.pageNo || 1;

    const [state, setState] = useState({
        data: [],
        currentPage: 1,
        showDropdown: null,
        showConfirmBox: false,
        deleteID: null,
        totalCount: 0,
        isLoading: false,
        activeTab: params?.tabName || "all"
    });
    const itemsPerPage = 5;



    console.log("state", state);



    const tabs = [
        { name: "All Requests", value: "all" },
        { name: "OPEN", value: "open" },
        { name: "Closed", value: "completed" },
        { name: "Received", value: "received" },
        { name: "In-progress", value: "in-progress" },
        { name: "Manual Closed", value: "manually-closed" },
    ];

    const handleTabClick = (tabName) => {

        setState((prevState) => {
            let filteredData;
            if (tabName === "all") {
                const param = { tabName: 'all' }
                getAllOrderDetailsWithSearchPagination(1, itemsPerPage, setState, searchText, 'all');
                navigate({ pathname: `/returns`, search: `?${createSearchParams(param)}` })
            } else if (tabName === "open") {
                const param = { tabName: 'open' }
                getAllOrderDetailsWithSearchPagination(1, itemsPerPage, setState, searchText, 'open');
                navigate({ pathname: `/returns`, search: `?${createSearchParams(param)}` })

            } else if (tabName === "completed") {
                const param = { tabName: 'completed' }
                getAllOrderDetailsWithSearchPagination(1, itemsPerPage, setState, searchText, 'completed');
                navigate({ pathname: `/returns`, search: `?${createSearchParams(param)}` })

            } else if (tabName === "received") {
                const param = { tabName: 'received' }
                getAllOrderDetailsWithSearchPagination(1, itemsPerPage, setState, searchText, 'received');
                navigate({ pathname: `/returns`, search: `?${createSearchParams(param)}` })

            } else if (tabName === "in-progress") {
                const param = { tabName: 'in-progress' }
                getAllOrderDetailsWithSearchPagination(1, itemsPerPage, setState, searchText, 'in-progress');
                navigate({ pathname: `/returns`, search: `?${createSearchParams(param)}` })

            } else if (tabName === "manually-closed") {
                const param = { tabName: "manually-closed" }
                getAllOrderDetailsWithSearchPagination(1, itemsPerPage, setState, searchText, "manually-closed");
                navigate({ pathname: `/returns`, search: `?${createSearchParams(param)}` })

            }

            return {
                ...prevState,
                activeTab: tabName,
                data: filteredData,
                currentPage: 1
            };
        });
    };



    useEffect(() => {
        getRecurringPlanDetails(setState, navigate)
        getAllOrderDetailsWithSearchPagination(pageNo, itemsPerPage, setState, searchText, state?.activeTab);
    }, [search, pageNo]);

    const nextPage = () => {
        const totalPages = Math.ceil(state.totalCount / itemsPerPage);
        if (state.currentPage < totalPages) {
            setState(prev => ({ ...prev, currentPage: prev.currentPage + 1 }));
            const param = { tabName: state?.activeTab, pageNo: state?.currentPage + 1 }
            navigate({ pathname: `/returns`, search: `?${createSearchParams(param)}` })
        }
    };

    const previousPage = () => {
        if (state.currentPage > 1) {
            setState(prev => ({ ...prev, currentPage: prev.currentPage - 1 }));
            const param = { tabName: state?.activeTab, pageNo: state?.currentPage - 1 }
            navigate({ pathname: `/returns`, search: `?${createSearchParams(param)}` })
        }
    };

    const NexTPageTo = () => {
        const dd = Math.ceil(state.totalCount / itemsPerPage)
        const param = { tabName: state?.activeTab, pageNo: dd }
        navigate({ pathname: `/returns`, search: `?${createSearchParams(param)}` })

    };

    const PreviousPageTo = () => {
        const param = { tabName: state?.activeTab, pageNo: 1 }
        navigate({ pathname: `/returns`, search: `?${createSearchParams(param)}` })

    };
    const handleEdit = (id) => {
        navigate('/vieworder-details/' + id);
    };

    const handleSearchKeyDown = (e) => {
        if (e.key === 'Enter') {
            const searchText = searchInputRef.current.value;
            addDataToSearch(navigate, 1, searchText);
        }
    };






    return (
        <div className="view-all-page">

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
                <div className="returns-status-page">


                    <div>
                        <ul className="tabs">
                            {tabs.map((tab) => (
                                <li
                                    key={tab.name}
                                    className={state.activeTab === tab.value ? "tab active" : "tab"}
                                    onClick={() => handleTabClick(tab.value)}
                                >
                                    {tab.name}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="ri-sort-option">
                        <div className="search-bar-viewall">
                            <input
                                ref={searchInputRef}
                                defaultValue={searchText}
                                placeholder="Search by orderNo"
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
                                        <td className="ri-td-header-orderDetails">Date</td>
                                        <td className="ri-td-header-orderDetails">OrderNo</td>
                                        <td className="ri-td-header-orderDetails">RON</td>
                                        <td className="ri-td-header-orderDetails">AWB</td>
                                        <td className="ri-td-header-orderDetails">Type</td>
                                        <td className="ri-td-header-orderDetails">Reason</td>
                                        <td className="ri-td-header-orderDetails">Product</td>
                                        <td className="ri-td-header-orderDetails">Status</td>
                                        <td className="ri-td-header-orderDetails">RefundStatus</td>



                                    </thead>
                                    <tbody className="tbody">
                                        {state?.data && state?.data.length > 0 && state?.data.map(item => (
                                            <div onClick={() => handleEdit(item._id)} className="ri-size-chart-name td-hover" key={item.id}>
                                                <div className="request-date">{item?.date}</div>
                                                <div className="list-order-details">#{item?.orderNo || '-'}</div>
                                                <div className="list-order-details">{item?.returnOrderNumber || '-'}</div>
                                                <div className="list-order-details">{item?.awb || '-'}</div>
                                                <div className="list-order-details">{item?.returnType || '-'}</div>
                                                <div className="list-order-details">{item?.reasonTitle || '-'}</div>
                                                <div className="list-order-details">
                                                    <div className="ri-order-image">
                                                        <img src={item?.image} alt="image" />

                                                    </div>
                                                </div>
                                                <div className="list-order-details">{item?.orderStatus}</div>
                                                <div className="list-order-details">{item?.paymentStatus}</div>




                                            </div>
                                        ))}
                                    </tbody>
                                </table>

                                <div className="pagination">
                                    <button className="first-page-button" onClick={() =>  PreviousPageTo()} disabled={state?.currentPage === 1}>
                                        &#9664;&#9664;
                                    </button>
                                    <button className="prev-button" onClick={previousPage} disabled={state.currentPage === 1}>
                                        &#9664;
                                    </button>
                                    {state.totalCount > 0 && <span>Page {state.currentPage} of {Math.ceil(state.totalCount / itemsPerPage)}</span>}
                                    <button className="next-button" onClick={nextPage} disabled={state.currentPage * itemsPerPage >= state.totalCount}>
                                        &#9654;
                                    </button>
                                    <button className="last-page-button" onClick={() => NexTPageTo()} disabled={state.currentPage * itemsPerPage >= state.totalCount}>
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
