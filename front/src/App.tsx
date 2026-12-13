import "./App.css";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import { useTranslation } from "react-i18next";
import { apiClient } from "./config/client.config";
import { translateProblem } from "./api/errorTranslator.api";
import type { Receipt } from "./interfaces/receipt.interface";

function App() {
  const { t } = useTranslation(["translation", "errors"]);

  const payOrder = async (orderId: string) => {
    try {
      const payload = {
        orderId,
        userId: 1,
      };

      const response = await apiClient.post<Receipt>("/orders", payload);
      const { orderId: paidOrderId, total } = response.data as Receipt;
      alert(`You have paid succesfully: ${paidOrderId} - ${total}`);
    } catch (error) {
      console.log("An error has ocurred: ", error);
      const translatedError = translateProblem(error, t);
      console.log("🚀 ~ payOrder ~ translatedError:", translatedError);
      alert(translatedError.message);
    }
  };

  return (
    <main id="center">
      <div className="hero">
        <img src={heroImg} className="base" width="170" height="179" alt="" />
        <img src={reactLogo} className="framework" alt="React logo" />
        <img src={viteLogo} className="vite" alt="Vite logo" />
      </div>
      <div>
        <h1>{t("translation:welcome")}</h1>
      </div>
      <button onClick={() => payOrder("order-1")} className="btn-primary">
        {t("translation:payWithInsufficientFunds")}
      </button>
      <button onClick={() => payOrder("order-3")} className="btn-primary">
        {t("translation:payPaidOrder")}
      </button>
      <button onClick={() => payOrder("order-2")} className="btn-primary">
        {t("translation:payWithEnoughFunds")}
      </button>
    </main>
  );
}

export default App;
