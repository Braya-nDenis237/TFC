import { Pencil } from "lucide-react";
import PrimaryButton from "./PrimaryButton";

export default function EditButton(props) {
    return (
        <PrimaryButton
            icon={Pencil}
            {...props}
        >
            Modifier
        </PrimaryButton>
    );
}