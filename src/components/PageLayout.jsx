  import Header from "./Header/Header";

  export default function PageLayout({ children }) {
    return (
      <div className="wrapper">
        <Header />
        {children}
      </div>
    );
  }
