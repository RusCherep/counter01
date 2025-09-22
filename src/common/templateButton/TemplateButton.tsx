type TemplateButtonType = {
    title: string
    disable?: boolean
    onClick: () => void
}

export const TemplateButton = (props: TemplateButtonType) => {

    return (
        <button className={"button"} disabled={props.disable} onClick={props.onClick}>{props.title}</button>
    );
};
