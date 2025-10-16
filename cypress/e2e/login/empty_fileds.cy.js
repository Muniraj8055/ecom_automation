import { loginPage } from "../../Pages/loginPage"
const loginObj = new loginPage()

describe('login test automation', ()=>{

     it('Login with empty fileds',()=>{

        loginObj.openUrl()
        loginObj.emptyusernamefield()
        loginObj.emptypasswordfield()
        loginObj.clickLogin()
        loginObj.emptyFieldAssertion()
    })

})