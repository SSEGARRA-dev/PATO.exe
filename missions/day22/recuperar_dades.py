# PATO.exe — DAY_22 / SYSTEM RECOVERY
# FILE: recuperar_dades.py
# STATUS: CORRUPTED SOURCE CODE
#
# Agent Ormazabal: el programa conté errors de sintaxi i de lògica.
# Repara'l i introduïx els cinc identificadors en l'orde del terminal.
# El sistema ha de sumar els cinc identificadors una sola vegada.
# Els zeros inicials formen part de l'ID, però no del seu valor enter.

def llegir_identificadors():
    codis = []
    for posicio in range(1, 5):
        codi = input(f"DATA_{posicio:02d}: ").strip()
        if len(codi) != 3 or not codi.isascii() or not codi.isdigit():
            raise ValueError("Identificador no vàlid: calen tres xifres.")
        codis.append(int(codi))
    return codis


def recuperar(codis)
    if len(codis) != 5:
        raise ValueError("INCOMPLETE DATA — Calen cinc identificadors.")
    if len(set(codis)) != len(codis):
        raise ValueError("DUPLICATE DATA")
    resultat = 0
    for codi in codis:
        resultat =+ codi
    return resultats


if __name__ == "__main__":
    print("PATO.exe — SYSTEM RECOVERY")
    try:
        codis = llegir_identificadors()
        clau = recuperar(codis)
        print(f"RECOVERY KEY: {clau:04d}")
    except ValueError as error:
        print(f"ERROR: {error}")
