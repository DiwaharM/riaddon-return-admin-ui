import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { addDataToSearch, getAllPackagesWithSearchPagination, removePackages } from "./functionality";
import DeleteConfirm from "../shared/deleteconfirm.jsx";
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";
import NoDataFound from "../shared/no-data-found/noDataFound.component.jsx";
import { Icon } from "shell-mfe-package";
import { getRecurringPlanDetails } from "../Plans/functionality.js";

export default function ViewAllPackages() {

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

    console.log(state?.data, "data");


    useEffect(() => {
        getRecurringPlanDetails(setState, navigate)
        getAllPackagesWithSearchPagination(state.currentPage, itemsPerPage, setState, searchText);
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
        const remainingItems = state?.totalCount - 1;
        const totalPages = Math.ceil(remainingItems / itemsPerPage);
        const newPage = state?.currentPage > totalPages ? state?.currentPage - 1 : state?.currentPage;
        await removePackages(state.deleteID, newPage, itemsPerPage, setState, searchText);
        setState(prev => ({ ...prev, showConfirmBox: false, currentPage: newPage, }));
    };


    const confirmDelete = (id) => {
        setState(prev => ({ ...prev, deleteID: id, showConfirmBox: true }));
    };

    const handleEdit = (id) => {
        navigate('/update-packages/' + id);
    };

    const handleSearchKeyDown = (e) => {
        if (e.key === 'Enter') {
            const searchText = searchInputRef.current.value;
            addDataToSearch(navigate, 1, searchText);
        }
    };

    return (
        <div className="view-all-page">
            <h2 className="header-subtitle-all">Packages</h2>

            <div className='ri-new-create-btn'>
                <Link to={'/create-packages'}> <button className="ri-create-buttons" > Add New</button></Link>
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
                                placeholder="Search by name"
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
                                        <td className="ri-td-header-packages">Name</td>
                                        <td className="ri-td-header-packages">Weight</td>
                                        <td className="ri-td-header-packages">Weight Unit</td>
                                        <td className="ri-td-header-packages">Length</td>
                                        <td className="ri-td-header-packages">Width</td>
                                        <td className="ri-td-header-packages">Height</td>
                                        <td className="ri-td-header-packages">Dimension Unit</td>
                                        <td className="ri-td-header-packages">Actions</td>

                                    </thead>
                                    <tbody className="tbody">
                                        {state?.data && state?.data.length > 0 && state?.data.map(item => (
                                            <div className="ri-size-chart-name td-hover" key={item.id}>
                                                <div className="ri-package-title">{item?.name}</div>
                                                <div className="ri-package-title">{item?.weight}</div>
                                                <div className="ri-package-title">{item?.weightUnit}</div>
                                                <div className="ri-package-title">{item?.length}</div>
                                                <div className="ri-package-title">{item?.width}</div>
                                                <div className="ri-package-title">{item?.height}</div>
                                                <div className="ri-package-title">{item?.dimensionsUnit}</div>
                                                <div className="ri-delete-packages">
                                                    <div onClick={() => handleEdit(item._id)}
                                                        className="btn-edit"><Icon type={'editicon'} /></div>
                                                    <div onClick={() => confirmDelete(item._id)}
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
