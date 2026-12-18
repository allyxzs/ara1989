.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1989 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1989 demo
grafico:
	./bin/ara1989 grafico assets/grafico.svg
serve:
	./bin/ara1989 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1989 grafico /tmp/ara1989-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1989-grafico-check.svg
	./bin/ara1989 demo > /dev/null
	./bin/ara1989 class exemplo/class.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
