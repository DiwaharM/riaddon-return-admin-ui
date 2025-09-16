import React, { useState, useEffect } from "react";
import { Link, useLocation } from 'react-router-dom';
import { Icon } from 'shell-mfe-package';
import menuData from '../shared/menu.json';
import { getShopDetails } from "../Account/functionality.js";
import './SideNavBar.css';
import { getStorage } from "../shared/common.functionality.js";

const SideNavBar = ({ menuOpen, menuList, expandMenu }) => {
    const [expanded, setExpanded] = useState(true);
    const [shopDetails, setShopDetails] = useState({});
    const [isResponsive, setIsResponsive] = useState(false);
    const search = useLocation();
    const currentPath = search.pathname


    const toggleMenuWidth = () => {
        setExpanded(!expanded);
        expandMenu();
    };




    useEffect(() => {
        const handleResize = () => {
            setIsResponsive(window.innerWidth <= 600);
        };

        handleResize();

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    useEffect(() => {
        getShopDetails(setShopDetails);
    }, []);
    const [isExpanded, setIsExpanded] = useState(false);



    const isActive = (link) => {
        if (link === '/returnreasons') {
            return currentPath === link || currentPath.startsWith('/return-reason') || currentPath.startsWith('/update-reasons');
        }
        return currentPath === link;
    };


    const dynamicRoutingOfConfirm = () => {
        const url = window.location.href;
        const uToken = getStorage('utoken');
        const linkUrl = 'https://d2lj4x8g5zy2ir.cloudfront.net'; // removed the malformed URL
        // window.location.href = `${linkUrl}/authenticate/${uToken}/?redirect=${encodeURIComponent(url)}`;
        window.location.href = `${linkUrl}/authenticate/${uToken}/?${url}`;
    };
    
    return (
        <nav className='sidenavbar'>
            {menuOpen && (
                <div className={`menu-popup ${expanded ? 'expanded' : ''}`}>
                    {isResponsive ? (
                        <div className="menu-icon" onClick={toggleMenuWidth}>
                            {expanded ? (
                                <svg style={{ marginLeft: '10px' }} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M2.92984 17.07C1.97473 16.1476 1.21291 15.0441 0.688821 13.8241C0.164731 12.604  -0.111131 11.2918 -0.122669 9.96403C-0.134207 8.63624 0.11881 7.31944 0.621618 6.09048C1.12443 4.86151 1.86696 3.745 2.80589 2.80607C3.74481 1.86714 4.86133 1.12461 6.09029 0.621801C7.31926 0.118993 8.63605 -0.134024 9.96385 -0.122486C11.2916 -0.110948 12.6038 0.164914 13.8239 0.689004C15.0439 1.21309 16.1474 1.97492 17.0698 2.93002C18.8914 4.81604 19.8994 7.34206 19.8766 9.96403C19.8538 12.586 18.8021 15.0941 16.948 16.9482C15.0939 18.8023 12.5858 19.854 9.96385 19.8768C7.34188 19.8995 4.81586 18.8916 2.92984 17.07ZM11.3998 10L14.2298 7.17002L12.8198 5.76002L9.99984 8.59002L7.16984 5.76002L5.75984 7.17002L8.58984 10L5.75984 12.83L7.16984 14.24L9.99984 11.41L12.8298 14.24L14.2398 12.83L11.4098 10H11.3998Z" fill="#B5B2B2" />
                                </svg>
                            ) : (
                                <Icon type='menuicon' />
                            )}
                        </div>
                    ) : (
                        <div className="logo">
                            <img src={require('../../assets/images/RI_LogoRerturnandexchange.png')} alt="Logo" />
                        </div>
                    )}
                    {menuData.backMenu.map((item, index) => (
                        item.enable && (
                            <div style={{ margin: '0 15px', borderTop: '1px solid mediumblue' }}>
                                <div
                                    className={`menu-item-border menu-item back-btn-border ${currentPath === item.link ? 'active' : ''} border-top`}
                                    key={index}
                                >
                                    <div className="back-to-shopify">
                                        <a className="back-to" href={`https://${shopDetails?.shop}/admin`}>
                                            <Icon type={item.icon} />
                                        </a>
                                        <a href={`https://${shopDetails?.shop}/admin`} className="text-side-nav-bar-back">
                                            {item.title}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        )
                    ))}


                    {menuData.homeMenu.map((item, index) => (
                        item.enable && (
                            <div key={item.id} style={{ margin: '0 15px', borderTop: '1px solid mediumblue' }}>
                                <Link to={item.link}>

                                    <div
                                        className={`menu-item ${currentPath === item.link ? 'active' : ''}`}
                                        key={index}
                                    >
                                        <div className="back-to-shopify">
                                            <Link className="back-to" to={item.link}>
                                                <Icon type={item.icon} />
                                            </Link>
                                            <Link className="text-side-nav-bar" to={item.link}>
                                                {item.title}
                                            </Link>
                                        </div>
                                    </div>
                                </Link>

                            </div>

                        )
                    ))}

                    {menuData.returns.map((item, index) => (
                        item.enable && (
                            <div style={{ margin: '0 12px' }}>
                                <Link to={item.link}>

                                    <div
                                        className={`menu-item-border menu-item ${isActive(item.link) ? 'active' : ''}`}
                                        key={index}
                                    >
                                        <div className="back-to-shopify">
                                            <Link className="back-to" to={item.link}>
                                                <Icon type={item.icon} />
                                            </Link>
                                            <Link className="text-side-nav-bar" to={item.link}>
                                                {item.title}
                                            </Link>
                                        </div>
                                    </div>
                                </Link>

                            </div>

                        )
                    ))}


                    {/* {menuData.analytics.map((item, index) => (
                        item.enable && (
                            <div style={{ margin: '0 15px' }}>
                                <Link to={item.link}>

                                    <div
                                        className={`menu-item ${currentPath === item.link ? 'active' : ''}`}
                                        key={index}
                                    >
                                        <div className="back-to-shopify">
                                            <Link className="back-to" to={item.link}>
                                                <Icon type={item.icon} />
                                            </Link>
                                            <Link className="text-side-nav-bar" to={item.link}>
                                                {item.title}
                                            </Link>
                                        </div>
                                    </div>
                                </Link>

                            </div>

                        )
                    ))} */}


                    {menuData.automation.map((item, index) => (
                        item.enable && (
                            <div style={{ margin: '0 15px' }}>
                                <Link to={item.link}>

                                    <div
                                        className={`menu-item ${currentPath === item.link ? 'active' : ''}`}
                                        key={index}
                                    >
                                        <div className="back-to-shopify">
                                            <Link className="back-to" to={item.link}>
                                                <Icon type={item.icon} />
                                            </Link>
                                            <Link className="text-side-nav-bar" to={item.link}>
                                                {item.title}
                                            </Link>
                                        </div>
                                    </div>
                                </Link>

                            </div>

                        )
                    ))}


                    {menuData.accountMenu.map((item, index) => (
                        item.enable && (
                            <div style={{ margin: '0 15px' }}>
                                <Link to={item.link}>

                                    <div
                                        className={`menu-item ${currentPath === item.link ? 'active' : ''}`}
                                        key={index}
                                    >
                                        <div className="back-to-shopify">
                                            <Link className="back-to" to={item.link}>
                                                <Icon type={item.icon} />
                                            </Link>
                                            <Link className="text-side-nav-bar" to={item.link}>
                                                {item.title}
                                            </Link>
                                        </div>
                                    </div>
                                </Link>

                            </div>

                        )
                    ))}

                    {menuData.planMenu.map((item, index) => (
                        item.enable && (
                            <div style={{ margin: '0 15px' }}>
                                <Link to={item.link}>

                                    <div
                                        className={`menu-item ${currentPath === item.link ? 'active' : ''}`}
                                        key={index}
                                    >
                                        <div className="back-to-shopify">
                                            <Link className="back-to" to={item.link}>
                                                <Icon type={item.icon} />
                                            </Link>
                                            <Link className="text-side-nav-bar" to={item.link}>
                                                {item.title}
                                            </Link>
                                        </div>

                                    </div>
                                </Link>

                            </div>

                        )
                    ))}

                    {menuData.help.map((item, index) => (
                        item.enable && (
                            <div style={{ margin: '0 15px' }}>
                                <Link to={item.link}>
                                    <div
                                        className={`menu-item ${currentPath === item.link ? 'active' : ''}`}
                                        key={index}
                                    >
                                        <div className="back-to-shopify">
                                            <Link className="back-to" to={item.link}>
                                                <Icon type={item.icon} />
                                            </Link>
                                            <Link className="text-side-nav-bar" to={item.link}>
                                                {item.title}
                                            </Link>

                                        </div>
                                    </div>
                                </Link>

                            </div>
                        )
                    ))}

                    <div className="settings-menu">
                        {menuData.settingsMenu.map((item, index) =>

                            <div className={`menu-item`}>
                                <div className={`menu-header ${isExpanded ? 'active' : ''}`} onClick={() => setIsExpanded(!isExpanded)}>
                                    <Icon type="settingicon" />
                                    <span className="settings-title">{item.title}</span>
                                    <span className="expand-icon">{isExpanded ? '▲' : '▼'}</span>

                                </div>
                                {isExpanded && (
                            //        <div className="submenu">
                            //        {menuData.settingsMenu[0].subMenu.map((item, index) =>
                            //            item.enable && (
                            //                item.title === 'Notification' ? (
                            //                    <div
                            //                        key={index}
                            //                        onClick={dynamicRoutingOfConfirm}
                            //                        className={`submenu-item ${currentPath === item.link ? 'active' : ''}`}
                            //                        style={{ cursor: 'pointer' }}
                            //                    >
                            //                        <span className="submenu-link">{item.title}</span>
                            //                    </div>
                            //                ) : (
                            //                    <Link key={index} to={item.link}>
                            //                        <div className={`submenu-item ${currentPath === item.link ? 'active' : ''}`}>
                            //                            <span className="submenu-link">{item.title}</span>
                            //                        </div>
                            //                    </Link>
                            //                )
                            //            )
                            //        )}
                            //    </div>
                            <div className="submenu">
                            {menuData.settingsMenu[0].subMenu.map((item, index) =>
                              item.enable && (
                                <Link key={index} to={item.link}>
                                  <div className={`submenu-item ${currentPath === item.link ? 'active' : ''}`} style={{ cursor: 'pointer' }}>
                                    <span className="submenu-link">{item.title}</span>
                                  </div>
                                </Link>
                              )
                            )}
                          </div>
                          
                                )}
                            </div>
                        )}

                    </div>


                </div>
            )
            }
        </nav >
    );
};

export default SideNavBar;
