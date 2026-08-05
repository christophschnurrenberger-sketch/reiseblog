<?php
/**
 * Konfiguration der eigenen Reichweitenmessung.
 *
 * Diese Datei liegt auf dem Webspace und wird NICHT ausgeliefert – PHP-Dateien
 * werden vom Server ausgefuehrt, nicht als Text gesendet. Trotzdem gehoert das
 * Passwort hier nur als Hash hinein, niemals im Klartext.
 */

return [
    /**
     * Ordner fuer die Messdaten.
     *
     * IDEAL: ein Pfad OBERHALB des Web-Verzeichnisses, dann ist er ueber das
     * Internet grundsaetzlich nicht erreichbar. Beispiel:
     *   __DIR__ . '/../../messdaten'
     *
     * Wenn dein Hoster das nicht zulaesst, bleibt die Vorgabe. Der Ordner
     * bekommt dann automatisch eine .htaccess, die den Zugriff sperrt.
     */
    'datenordner' => __DIR__ . '/_messdaten',

    /**
     * Passwort fuer die Auswertung.
     *
     * Erzeuge den Hash EINMALIG, indem du diese Zeile in einer PHP-Datei
     * ausfuehrst und das Ergebnis hier eintraegst:
     *
     *   echo password_hash('deinPasswort', PASSWORD_DEFAULT);
     *
     * Alternativ oeffne dashboard.php im Browser – solange hier der
     * Platzhalter steht, zeigt sie dir ein Formular, das den Hash erzeugt.
     */
    'passwort_hash' => 'BITTE_HASH_EINTRAGEN',

    /**
     * Erlaubte Herkunft der Messanfragen. Verhindert, dass fremde Seiten
     * Daten in deine Statistik schreiben. Ohne abschliessenden Slash.
     */
    'erlaubte_herkunft' => ['https://www.deine-domain.de', 'https://deine-domain.de'],

    /**
     * Do-Not-Track- und Global-Privacy-Control-Signale respektieren.
     * Dringend empfohlen und in der Datenschutzerklaerung so beschrieben.
     */
    'dnt_respektieren' => true,

    /**
     * Eigene Aufrufe ausschliessen. Traege hier deine feste IP ein, falls
     * vorhanden. Bei wechselnder IP nutze stattdessen den Parameter
     * ?f54_ignorieren=1 – er setzt einen dauerhaften Ausschluss im Browser.
     */
    'eigene_ips' => [],

    /**
     * Wie lange Rohdaten aufbewahrt werden (in Monaten).
     * Aeltere Monatsdateien werden beim naechsten Aufruf der Auswertung
     * automatisch geloescht. 0 bedeutet: nie loeschen.
     */
    'aufbewahrung_monate' => 14,
];
