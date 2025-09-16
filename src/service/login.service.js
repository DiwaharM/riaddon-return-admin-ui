import { login,install } from "../graphql/loginpage"


export default class LoginService {
    login(client,input) {
        return client.mutate({
            mutation: login,
            variables: {
                input: input
            }
        })
    }
    install(client,input) {
        return client.mutate({
            mutation: install,
            variables: {
                input: input

            }
        })
    }
}