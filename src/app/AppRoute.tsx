import {BrowserRouter, Route, Routes} from "react-router-dom";
import {PostPage} from "../pages/PostPage.tsx";
import {Navigation} from "../components/Navigation.tsx";
import {UsersPage} from "../pages/UsersPage.tsx";

function AppRoute() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path={'/'} element={<Navigation/>} >
            <Route path={'/post'} element={<PostPage/>} />
            <Route path={'/user'} element={<UsersPage/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoute
