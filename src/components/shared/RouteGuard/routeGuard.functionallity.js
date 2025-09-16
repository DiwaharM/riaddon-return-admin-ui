export function getSplitedUrls(urls, delimiter) {
    const urlWithoutFirstLetter = urls.slice(1);
    const splitUrls = urlWithoutFirstLetter.split(delimiter);
    if (splitUrls.length > 2) {
        const firstTwoUrls = splitUrls.slice(0, 2);
        return firstTwoUrls;
    } else if (splitUrls.length === 2 || splitUrls.length < 2) {
        return splitUrls;
    }
}

export function isPathValid(menuItems, path) {
    let isPathValid = false;

    for (let menuItem of menuItems) {
        let currentSubMenu = menuItem.subMenu;
        let isMatched = 0;

        for (let i = 0; i < path.length; i++) {
            const currentPathSegment = path[i];
            const matchingSubMenu = currentSubMenu?.find((item) => item.link === currentPathSegment);

            if (matchingSubMenu && matchingSubMenu.enable) {
                isMatched += 1
            }
            if (!matchingSubMenu || !matchingSubMenu.enable) {
                isMatched = 0;
                break;
            }
            currentSubMenu = matchingSubMenu.subMenu;
        }
        if (isMatched == path.length) {
            isPathValid = true;
            break;
        }
    }

    return isPathValid;
}