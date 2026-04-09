import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Books from "../Pages/Books";
import HomePage from "../Pages/HomePage";
import Error from "../Pages/Error";
import BookDetails from "../Pages/BookDetails";

 export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index : true,
        element: <HomePage/>
      },
      {
        path: "/books",
        element: <Books />
      },
      {
        path: "/bookDetails/:bookId",
        Component: BookDetails,
        loader: ()=> fetch('/booksData.json') //fetch kore details teke use korce
      },
    ],
    errorElement: <Error/>
  },
]);