import { Trash2 } from "lucide-react";
import DangerButton from "./DangerButton";

export default function DeleteButton(props) {
    return (
        <DangerButton
            icon={Trash2}
            {...props}
        >
            Supprimer
        </DangerButton>
    );
}