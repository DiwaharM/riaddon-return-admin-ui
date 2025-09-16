import { useAuth } from "./authProvider.jsx";


export function AuthGuard({ children }) {
    const {valid} = useAuth();
    const [loginPage, pannelPage] = children;
    return valid ? pannelPage : loginPage;
}
