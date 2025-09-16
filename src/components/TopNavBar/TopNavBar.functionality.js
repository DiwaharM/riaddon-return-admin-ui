export const toggleDropdown = (state, setState) => {
  setState(prevState => ({
    ...prevState,
    showDropdown: !prevState.showDropdown
  }));
};

// export const toggleMenuWidth = () => {
//   setExpanded(!expanded);
// };
export const openPasswordPopup = (state, setState) => {
  setState(prevState => ({
    ...prevState,
    showPassword: true
  }));
};

export const closePasswordPopup = (state, setState) => {
  setState(prevState => ({
    ...prevState,
    showPassword: false
  }));
};

export function updateEnableValues(menuList, dashboardList) {
  for (const dashboardItem of dashboardList) {
    const matchingMenu = menuList.find(menuItem => menuItem.id === dashboardItem.id);

    if (matchingMenu) {
      dashboardItem.enable = matchingMenu.enable;

      if (dashboardItem.subMenu && matchingMenu.subMenu) {
        updateEnableValues(matchingMenu.subMenu, dashboardItem.subMenu);
      }
    }
  }
  return dashboardList;
}


