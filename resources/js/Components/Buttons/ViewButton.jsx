import { Eye } from "lucide-react";

import SecondaryButton from "./SecondaryButton";

export default function DeleteButton(props) {
    return (
        <SecondaryButton
            icon={Eye}
            {...props}
        >
           Voir
        </SecondaryButton>
    );
}