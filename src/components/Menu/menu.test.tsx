import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Menu, { MenuProps } from "./menu";
import MenuItem from "./menuItem";
import SubMenu from "./subMenu";

const testProps: MenuProps = {
    defaultIndex: "0",
    onSelect: jest.fn(),
    className: "test",
};
const testVerticalProps: MenuProps = {
    defaultIndex: "0",
    mode: "vertical",
};
const submenuStyle = `
    .mxp-submenu {
        display:none;
    }
    .mxp-submenu.menu-opened{
        display: block;
    }
`;
const generateMenu = (props: MenuProps) => {
    return (
        <Menu {...props}>
            <MenuItem>active</MenuItem>
            <MenuItem disabled>disabled</MenuItem>
            <MenuItem>xyz</MenuItem>
            <SubMenu title="dropdown">
                <MenuItem>dropdown 1</MenuItem>
            </SubMenu>
        </Menu>
    );
};
const renderMenu = (props: MenuProps) => {
    render(
        <>
            <style>{submenuStyle}</style>
            {generateMenu(props)}
        </>
    );
};

describe("test Menu and MenuItem Component", () => {
    it("should render correct menu and menu-item with default props", () => {
        renderMenu(testProps);
        const menuEl = screen.getByTestId("test-menu");
        const activeEl = screen.getByText("active");
        const disableEl = screen.getByText("disabled");

        expect(menuEl).toBeInTheDocument();
        expect(menuEl).toHaveClass("mxp-menu test");
        expect(activeEl).toHaveClass("mxp-menu-item is-active");
        expect(disableEl).toHaveClass("mxp-menu-item is-disabled");
    });
    it("click item should change active and call the right callback function", () => {
        renderMenu(testProps);
        const activeEl = screen.getByText("active");
        const disableEl = screen.getByText("disabled");
        const thirdItem = screen.getByText("xyz");

        fireEvent.click(thirdItem);
        expect(thirdItem).toHaveClass("is-active");
        expect(activeEl).not.toHaveClass("is-active");
        expect(testProps.onSelect).toHaveBeenCalledWith("2");
        fireEvent.click(disableEl);
        expect(disableEl).not.toHaveClass("is-active");
        expect(testProps.onSelect).not.toHaveBeenCalledWith();
    });
    it("should render vertical mode when mode is set to vertical", () => {
        renderMenu(testVerticalProps);
        expect(screen.getByTestId("test-menu")).toHaveClass("menu-vertical");
    });
    it("should dropdown items when hover on subMenu", async () => {
        renderMenu(testProps);
        expect(screen.queryByText("dropdown 1")).toBeNull();
        const dropdownEl = screen.getByText("dropdown");

        fireEvent.mouseEnter(dropdownEl);
        await waitFor(() => {
            expect(screen.getByText("dropdown 1")).toBeVisible();
        });
        fireEvent.click(screen.getByText("dropdown 1"));
        expect(testProps.onSelect).toHaveBeenCalledWith("3-0");
        fireEvent.mouseLeave(dropdownEl);
        await waitFor(() => {
            expect(screen.queryByText("dropdown 1")).not.toBeVisible();
        });
    });
    it("should drop items when click title in vertical mode", () => {
        renderMenu(testVerticalProps);
        const dropdownEl = screen.getByText("dropdown");

        fireEvent.click(dropdownEl);
        expect(screen.getByText("dropdown 1")).toBeVisible();
    });
});
