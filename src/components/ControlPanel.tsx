import { Settings, useSettings } from '../contexts/SettingsContext'

const wallpapers: { id: Settings['wallpaper']; label: string }[] = [
  { id: 'bliss', label: 'Green hill' },
  { id: 'teal', label: 'Plain teal' },
]

export const ControlPanel = () => {
  const { settings, updateSettings } = useSettings()
  const isTeal = settings.wallpaper === 'teal'

  return (
    <>
      <fieldset>
        <legend>Wallpaper</legend>
        {wallpapers.map(({ id, label }) => (
          <div className="field-row" key={id}>
            <input
              type="radio"
              name="wallpaper"
              id={`wallpaper-${id}`}
              checked={settings.wallpaper === id}
              onChange={() => updateSettings({ wallpaper: id })}
            />
            <label htmlFor={`wallpaper-${id}`}>{label}</label>
          </div>
        ))}
      </fieldset>
      <div className="field-row control-panel-ripples">
        <input
          type="checkbox"
          id="ripples"
          checked={settings.ripples}
          disabled={isTeal}
          onChange={e => updateSettings({ ripples: e.target.checked })}
        />
        <label htmlFor="ripples">Water ripples when you move over the wallpaper</label>
      </div>
      {isTeal && <p>Ripples need the green hill wallpaper.</p>}
    </>
  )
}
