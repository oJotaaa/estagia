from django.core.management.base import BaseCommand
from api.models import Vaga  # Vamos importar o nosso modelo Vaga
from datetime import date, timedelta


class Command(BaseCommand):
    # Uma pequena ajuda/descrição para o comando
    help = 'Remove vagas com mais de 30 dias de duração'

    def handle(self, *args, **options):
        data_limite = date.today() - timedelta(days=30)

        vagas_expiradas = Vaga.objects.filter(data_publicacao__lt=data_limite)

        if vagas_expiradas:
            vagas_expiradas.delete()
            self.stdout.write(f"Vagas removidas.")
        else:
            self.stdout.write(f"Nenhuma vaga expirada no momento.")