import { useApp } from '../state/AppContext.jsx';
import { IconTransfer, IconPay, IconWithdraw, IconProducts } from '../components/Icons.jsx';

export default function BottomNav() {
  const { v } = useApp();

  return (
    <nav className="bottom-nav">
      <button type="button" className="nav-item" onClick={v.tapTransfer}>
        <IconTransfer /><span>Transferir</span>
      </button>
      <button type="button" className="nav-item" onClick={v.tapPay}>
        <IconPay /><span>Pagar</span>
      </button>
      <button type="button" className="nav-item" onClick={v.tapToke}>
        <span className="toke-btn">toke</span>
        <span style={{ height: 24 }} />
        <span>Toke</span>
      </button>
      <button type="button" className="nav-item" onClick={v.tapWithdraw}>
        <IconWithdraw /><span>Retirar</span>
      </button>
      <button type="button" className="nav-item" onClick={v.goProducts}>
        <IconProducts color={v.navProducts} />
        <span style={{ color: v.navProducts }}>Productos</span>
      </button>
    </nav>
  );
}
