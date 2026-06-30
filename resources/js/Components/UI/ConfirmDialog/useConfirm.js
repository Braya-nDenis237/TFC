import { useContext } from "react";
import ConfirmContext from "./ConfirmContext";

export default function useConfirm() {
    const context = useContext(ConfirmContext);

    // console.log("Context reçu :", context);

    return context;
}