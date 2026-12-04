python -m venv .venv
call .venv\Scripts\activate
pip install build
python -m build --outdir dist ..\
pip install dist\elevenlabs-0.29940.24722-py3-none-any.whl --force-reinstall
