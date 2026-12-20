import { fireEvent, render, screen } from "@testing-library/react";
import Button, { ButtonProps } from "./button";

const defaultProps = {
    onClick: jest.fn(),
};
const testProps: ButtonProps = {
    btnType: "primary",
    size: "lg",
    className: "myClass",
};
const disabledProps: ButtonProps = {
    disabled: true,
    onClick: jest.fn(),
};

describe("test Button Component", () => {
    // test === it
    it("should render the correct default button", () => {
        render(<Button {...defaultProps}>Nice</Button>);
        const element = screen.getByText("Nice") as HTMLButtonElement;
        expect(element).toBeInTheDocument();
        expect(element.disabled).toBeFalsy();
        expect(element?.tagName).toEqual("BUTTON");
        expect(element).toHaveClass("btn btn-default");
        fireEvent.click(element);
        expect(defaultProps.onClick).toHaveBeenCalled();
    });
    test("should render the correct component with diffrent props", () => {
        render(<Button {...testProps}>Nice</Button>);
        const element = screen.getByText("Nice");
        expect(element).toBeInTheDocument();
        expect(element).toHaveClass("btn-primary btn-lg myClass");
    });
    it("should render a link when btnType equals link", () => {
        render(<Button btnType="link">Link</Button>);
        const element = screen.getByText("Link");
        expect(element).toBeInTheDocument();
        expect(element.tagName).toEqual("A");
        expect(element).toHaveClass("btn btn-link");
    });
    it("should render disabled status when disable set to true", () => {
        render(<Button {...disabledProps}>Nice</Button>);
        const element = screen.getByText("Nice") as HTMLButtonElement;
        expect(element).toBeInTheDocument();
        expect(element.disabled).toBeTruthy();
        fireEvent.click(element);
        expect(disabledProps.onClick).not.toHaveBeenCalled();
    });
});
