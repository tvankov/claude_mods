# limit-anzeige

A small mod for Claude Code: it pins one line under the prompt with your plan limits, the 5-hour window and the weekly window, in percent used and with the reset time. The numbers update with each answer.

```
5 Std.: 9 % (bis 20:20) · Woche: 2 % (bis Mo 11:00)
```

The labels are in German. Plan limits exist on Claude subscriptions; without one the line shows no numbers.

It only reads `$.session.usage()` and draws a status line. It sends nothing anywhere and changes no files.

## Install

At the prompt of a terminal session:

```
/plugin install limit-anzeige --marketplace tvankov/claude_mods
```

From a shell:

```
claude plugin install limit-anzeige --marketplace tvankov/claude_mods
```

In the desktop app: click + next to the prompt box, then Plugins, Add marketplace with `tvankov/claude_mods`, then Add plugin.

## Auf Deutsch

Zeigt unter dem Eingabefeld das 5-Stunden- und das Wochenlimit deines Claude-Abos: verbrauchte Prozent und wann es sich zurücksetzt.

## License

MIT
