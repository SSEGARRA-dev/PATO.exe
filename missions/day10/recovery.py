# =====================================
# PATO.exe / DAY_10
# CLASSIFIED RECOVERY PROTOCOL
# =====================================

# AGENT: ORMAZABAL
# SECURITY LEVEL: 04
# ERROR 403: ACCESS DENIED

# WARNING: DATABASE CORRUPTED
# DATA MISSING

anomalia = []
aillament = []
quarantena = []
pendents = []

# Reconstruir les dades utilitzant
# els identificadors dels intrusos
# que actualment estan sota custodia.

a = sum(anomalia)
b = sum(aillament)
c = sum(quarantena)
d = sum(pendents)

key = (a * 3 + b * 2 + c + d * 4) % 1000000

print(f"RECOVERY KEY: {key:06d}")