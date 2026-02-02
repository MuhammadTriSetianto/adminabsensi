import MenuItem from "./MenuItem";
const MenuList = ({ menuItems, activeMenu, isOpen, onMenuClick }) => {
  return (
    <nav className="flex-1 p-3 space-y-1.5 overflow-y-auto custom-scrollbar min-h-0">
      {menuItems.map((item) => (
        <MenuItem
          key={item.id}
          item={item}
          isActive={activeMenu === item.id}
          isOpen={isOpen}
          onClick={onMenuClick}
        />
      ))}
    </nav>
  );
};
export default MenuList