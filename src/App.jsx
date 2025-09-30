import { Suspense } from "react";
import Heading from "./components/Heading";
import Navbar from "./components/Navbar";
import OrderContainer from "./components/OrderContainer";
import { ToastContainer } from "react-toastify";
import Loader from "./components/Loader";
import Footer from "./components/Footer";

const loadOrders = () => fetch("/orders.json").then((res) => res.json());

const App = () => {
  const ordersPromise = loadOrders();

  return (
    <div>
      <header className="w-11/12 mx-auto py-3">
        <Navbar></Navbar>
      </header>
      <section>
        <Heading>Kitchen Room</Heading>
      </section>
      <section>
        <Suspense fallback={<Loader />}>
          <OrderContainer promise={ordersPromise}></OrderContainer>
        </Suspense>
      </section>
      <section>
        <Footer />
      </section>
      
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </div>
  );
};

export default App;
